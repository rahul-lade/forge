'use server';

import { revalidatePath } from 'next/cache';
import { GoogleGenAI } from '@google/genai';

import { prisma } from '@/lib/prisma';
import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';

export const getChatsAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const chats = await prisma.aiChat.findMany({
            where: { userId: session.user.id },
            orderBy: { updatedAt: 'desc' },
        });
        return chats;
    } catch (error) {
        console.error('Error fetching AI chats:', error);
        return [];
    }
};

export const getChatMessagesAction = async (chatId: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        // Verify ownership
        const chat = await prisma.aiChat.findUnique({
            where: { id: chatId },
            select: { userId: true },
        });

        if (!chat || chat.userId !== session.user.id) {
            throw new Error('Chat not found or unauthorized');
        }

        const messages = await prisma.aiMessage.findMany({
            where: { chatId },
            orderBy: { createdAt: 'asc' },
        });
        return messages;
    } catch (error) {
        console.error('Error fetching AI messages:', error);
        return [];
    }
};

export const sendMessageAction = async (chatId: string | null, content: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    if (!process.env.GEMINI_API_KEY) {
        throw new Error('AI features are not configured yet.');
    }

    try {
        let activeChatId = chatId;

        // 1. Create a new chat if none exists
        if (!activeChatId) {
            // Generate a simple title based on the first message
            const title = content.length > 30 ? content.substring(0, 30) + '...' : content;
            const newChat = await prisma.aiChat.create({
                data: {
                    userId: session.user.id,
                    title,
                },
            });
            activeChatId = newChat.id;
        } else {
            // Verify ownership
            const chat = await prisma.aiChat.findUnique({
                where: { id: activeChatId },
                select: { userId: true },
            });

            if (!chat || chat.userId !== session.user.id) {
                throw new Error('Chat not found or unauthorized');
            }
        }

        // 2. Save user message
        await prisma.aiMessage.create({
            data: {
                chatId: activeChatId,
                role: 'user',
                content,
            },
        });

        // 3. Update chat timestamp
        await prisma.aiChat.update({
            where: { id: activeChatId },
            data: { updatedAt: new Date() },
        });

        // 4. Fetch context (Last 3 workouts, today's meals)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const [recentWorkouts, todayMeals, userProfile] = await Promise.all([
            prisma.workout.findMany({
                where: { userId: session.user.id, status: 'COMPLETED' },
                orderBy: { completedAt: 'desc' },
                take: 3,
                include: { sets: { include: { exercise: true } } }
            }),
            prisma.meal.findMany({
                where: { userId: session.user.id, date: { gte: today } },
                include: { entries: true }
            }),
            prisma.user.findUnique({
                where: { id: session.user.id }
            })
        ]);

        let contextString = `Current Date: ${new Date().toISOString()}\n`;
        contextString += `User Profile: Age ${userProfile?.age || 'unknown'}, Weight ${userProfile?.weight || 'unknown'}kg, Goal: ${userProfile?.goal || 'unknown'}, Experience: ${userProfile?.experience || 'unknown'}\n`;

        contextString += '\nRecent Workouts:\n';
        recentWorkouts.forEach((w) => {
            contextString += `- ${w.name} on ${w.completedAt?.toDateString()}: ${w.sets.length} sets logged.\n`;
        });

        contextString += '\nToday\'s Nutrition: \n';
        let totalCals = 0, totalP = 0, totalC = 0, totalF = 0;
        todayMeals.forEach(m => {
            m.entries.forEach(e => {
                totalCals += e.calories;
                totalP += e.protein;
                totalC += e.carbs;
                totalF += e.fat;
            });
        });
        contextString += `Logged ${todayMeals.length} meals today. Total Macros: ${Math.round(totalCals)}kcal, ${Math.round(totalP)}g Protein, ${Math.round(totalC)}g Carbs, ${Math.round(totalF)}g Fat.\n`;

        // 5. Build prompt and call Gemini API
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
        You are Forge AI, an elite, motivational, and highly knowledgeable fitness coach. 
        You are chatting with a user inside the Forge Fitness OS app.
        Keep your responses concise, actionable, and encouraging. Use markdown for formatting. 
        Do not use emojis excessively. Never break character.

        Here is the user's current context from the app:
        ---
        ${contextString}
        ---

        User's latest message:
        "${content}"
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const aiText = response.text || "I'm sorry, I couldn't formulate a response right now. Please try again.";

        // 6. Save AI message
        const aiMessage = await prisma.aiMessage.create({
            data: {
                chatId: activeChatId,
                role: 'model',
                content: aiText,
            },
        });

        revalidatePath('/coach');

        return {
            success: true,
            chatId: activeChatId,
            message: aiMessage
        };

    } catch (error) {
        console.error('Error in sendMessageAction:', error);
        return { success: false, error: 'Failed to process AI message' };
    }
};
