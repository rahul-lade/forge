import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

import { auth } from '@/server/auth';
import { NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME } from '@/env';

cloudinary.config({
    cloud_name: NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
    const session = await auth();
    if (!session?.user?.id) {
        return new NextResponse('Unauthorized', { status: 401 });
    }

    try {
        const body = await request.json();
        const { paramsToSign } = body;

        const signature = cloudinary.utils.api_sign_request(
            paramsToSign,
            process.env.CLOUDINARY_API_SECRET!
        );

        return NextResponse.json({ signature });
    } catch (error) {
        console.error('Cloudinary signing error:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
