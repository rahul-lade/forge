import NextAuth from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';

import { prisma } from '@/lib/prisma';

import authConfig from './auth.config';

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    session: { strategy: 'jwt' },
    pages: {
        signIn: '/login',
    },
    callbacks: {
        jwt: async ({ token, user }) => {
            if (user) {
                token.id = user.id;

                // Prisma adapter returns the full User model including custom fields
                const dbUser = user as unknown as { role?: string; plan?: string };
                token.role = dbUser.role ?? 'USER';
                token.plan = dbUser.plan ?? 'FREE';
            }
            return token;
        },
        session: async ({ session, token }) => {
            if (token && session.user) {
                session.user.id = token.id as string;
                (session.user as unknown as { role: string }).role = token.role as string;
                (session.user as unknown as { plan: string }).plan = token.plan as string;
            }
            return session;
        },
    },
    ...authConfig,
});
