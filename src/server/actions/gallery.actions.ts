'use server';

import { revalidatePath } from 'next/cache';

import { prisma } from '@/lib/prisma';
import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';

export const getGalleryPhotosAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const photos = await prisma.galleryPhoto.findMany({
            where: { userId: session.user.id },
            orderBy: { takenAt: 'desc' },
        });
        return photos;
    } catch (error) {
        console.error('Error fetching gallery photos:', error);
        return [];
    }
};

interface ISavePhotoPayload {
    url: string;
    publicId: string;
    thumbnailUrl?: string;
    isPrivate: boolean;
    takenAt: Date;
    bodyWeight?: number;
}

export const saveGalleryPhotoAction = async (payload: ISavePhotoPayload) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const newPhoto = await prisma.galleryPhoto.create({
            data: {
                userId: session.user.id,
                url: payload.url,
                publicId: payload.publicId,
                thumbnailUrl: payload.thumbnailUrl,
                isPrivate: payload.isPrivate,
                takenAt: payload.takenAt,
                bodyWeight: payload.bodyWeight,
            },
        });

        if (payload.bodyWeight) {
            const startOfDay = new Date(payload.takenAt);
            startOfDay.setHours(0, 0, 0, 0);

            const existingLog = await prisma.weightLog.findFirst({
                where: {
                    userId: session.user.id,
                    date: { gte: startOfDay },
                },
            });

            if (existingLog) {
                await prisma.weightLog.update({
                    where: { id: existingLog.id },
                    data: { weight: payload.bodyWeight },
                });
            } else {
                await prisma.weightLog.create({
                    data: {
                        userId: session.user.id,
                        weight: payload.bodyWeight,
                        date: startOfDay,
                    },
                });
            }
        }

        revalidatePath(ROUTES.GALLERY);
        return { success: true, photoId: newPhoto.id };
    } catch (error) {
        console.error('Error saving gallery photo:', error);
        return { success: false, error: 'Failed to save photo' };
    }
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const deleteGalleryPhotoAction = async (id: string, _publicId: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        // Here we could also delete from Cloudinary using cloudinary admin api,
        // but for now, we just delete from db
        await prisma.galleryPhoto.delete({
            where: { id, userId: session.user.id },
        });

        revalidatePath(ROUTES.GALLERY);
        return { success: true };
    } catch (error) {
        console.error('Error deleting photo:', error);
        return { success: false, error: 'Failed to delete photo' };
    }
};

export const checkGalleryPinSetupAction = async () => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { galleryPin: true },
        });

        return { hasPin: !!user?.galleryPin };
    } catch (error) {
        console.error('Error checking PIN:', error);
        return { hasPin: false };
    }
};

export const verifyGalleryPinAction = async (pin: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            select: { galleryPin: true },
        });

        if (!user?.galleryPin) return { success: false, error: 'PIN not set up' };

        if (user.galleryPin === pin) {
            return { success: true };
        } else {
            return { success: false, error: 'Incorrect PIN' };
        }
    } catch (error) {
        console.error('Error verifying PIN:', error);
        return { success: false, error: 'Failed to verify PIN' };
    }
};

export const setGalleryPinAction = async (pin: string) => {
    const session = await auth();
    if (!session?.user?.id) throw new Error('Unauthorized');

    try {
        await prisma.user.update({
            where: { id: session.user.id },
            data: { galleryPin: pin },
        });

        return { success: true };
    } catch (error) {
        console.error('Error setting PIN:', error);
        return { success: false, error: 'Failed to set PIN' };
    }
};
