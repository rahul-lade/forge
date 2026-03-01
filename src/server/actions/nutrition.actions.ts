'use server';

import { revalidatePath } from 'next/cache';
import { MealType } from '@/generated/prisma/client/enums';

import { prisma } from '@/lib/prisma';
import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';

export const searchFoodsAction = async (query: string) => {
    try {
        const foods = await prisma.foodItem.findMany({
            where: {
                OR: [
                    { name: { contains: query, mode: 'insensitive' } },
                    { nameHindi: { contains: query, mode: 'insensitive' } },
                ],
            },
            take: 20,
        });
        return foods;
    } catch (error) {
        console.error('Error searching foods:', error);
        return [];
    }
};

export const getMealsByDateAction = async (date: Date) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    // Set time to start and end of day in UTC to accurately fetch by date
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    try {
        const meals = await prisma.meal.findMany({
            where: {
                userId: session.user.id,
                date: {
                    gte: startOfDay,
                    lte: endOfDay,
                },
            },
            include: {
                entries: {
                    include: {
                        foodItem: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'asc',
            },
        });
        return meals;
    } catch (error) {
        console.error('Error fetching meals:', error);
        return [];
    }
};

interface ILogMealPayload {
    type: MealType;
    date: Date;
    notes?: string;
    entries: Array<{
        foodItemId?: string;
        customName?: string;
        quantity: number;
        calories: number;
        protein: number;
        carbs: number;
        fat: number;
    }>;
}

export const logMealAction = async (payload: ILogMealPayload) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const newMeal = await prisma.meal.create({
            data: {
                userId: session.user.id,
                type: payload.type,
                date: payload.date,
                notes: payload.notes,
                entries: {
                    create: payload.entries.map((entry) => ({
                        foodItemId: entry.foodItemId,
                        customName: entry.customName,
                        quantity: entry.quantity,
                        calories: entry.calories,
                        protein: entry.protein,
                        carbs: entry.carbs,
                        fat: entry.fat,
                    })),
                },
            },
        });

        revalidatePath(ROUTES.NUTRITION);
        return { success: true, mealId: newMeal.id };
    } catch (error) {
        console.error('Error logging meal:', error);
        return { success: false, error: 'Failed to log meal' };
    }
};

export const parseMealWithAIAction = async (description: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    if (!process.env.GEMINI_API_KEY) {
        return { success: false, error: 'AI features are not configured yet.' };
    }

    try {
        const { GoogleGenAI } = await import('@google/genai');
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
        You are a nutrition expert parsing a user's meal description. 
        Description: "${description}"

        Extract the food items, estimate their calories (kcal), protein (g), carbs (g), and fat (g) per item.
        Return ONLY a JSON array of objects with the following keys strictly matching this format:
        [
          {
            "customName": "Food Name",
            "quantity": 1,
            "calories": 100,
            "protein": 10,
            "carbs": 20,
            "fat": 5
          }
        ]
        Do not include markdown blocks or any other text.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const text = response.text || '[]';
        const startIdx = text.indexOf('[');
        const endIdx = text.lastIndexOf(']') + 1;

        if (startIdx !== -1 && endIdx !== -1) {
            const jsonStr = text.substring(startIdx, endIdx);
            const parsed = JSON.parse(jsonStr);
            return { success: true, data: parsed };
        }

        return { success: false, error: 'Could not parse AI response' };
    } catch (error) {
        console.error('AI Parse error:', error);
        return { success: false, error: 'AI processing failed' };
    }
};

export const logWaterAction = async (amountMl: number) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const today = new Date();
        // check if entry exists for today
        const startOfDay = new Date(today);
        startOfDay.setHours(0, 0, 0, 0);

        const existing = await prisma.waterLog.findFirst({
            where: {
                userId: session.user.id,
                date: {
                    gte: startOfDay,
                },
            },
        });

        if (existing) {
            await prisma.waterLog.update({
                where: { id: existing.id },
                data: { amount: existing.amount + amountMl },
            });
        } else {
            await prisma.waterLog.create({
                data: {
                    userId: session.user.id,
                    amount: amountMl,
                    date: today,
                },
            });
        }

        revalidatePath(ROUTES.NUTRITION);
        return { success: true };
    } catch (error) {
        console.error('Error logging water:', error);
        return { success: false, error: 'Failed to log water' };
    }
};

export const getWaterByDateAction = async (date: Date) => {
    const session = await auth();
    if (!session?.user?.id) return 0;

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    try {
        const log = await prisma.waterLog.findFirst({
            where: {
                userId: session.user.id,
                date: {
                    gte: startOfDay,
                    lte: endOfDay,
                },
            },
        });
        return log?.amount || 0;
    } catch (error) {
        console.error('Error fetching water:', error);
        return 0;
    }
};

export const getWeeklyNutritionReportAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    try {
        const [meals, waterLogs] = await Promise.all([
            prisma.meal.findMany({
                where: {
                    userId: session.user.id,
                    date: { gte: sevenDaysAgo },
                },
                include: {
                    entries: true,
                },
            }),
            prisma.waterLog.findMany({
                where: {
                    userId: session.user.id,
                    date: { gte: sevenDaysAgo },
                },
            }),
        ]);

        return { meals, waterLogs };
    } catch (error) {
        console.error('Error fetching weekly report:', error);
        return { meals: [], waterLogs: [] };
    }
};
