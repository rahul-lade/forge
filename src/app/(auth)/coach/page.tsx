import { redirect } from 'next/navigation';

import { auth } from '@/server/auth';
import { ROUTES } from '@/constants/appConstants';
import { getChatsAction } from '@/server/actions/ai.actions';
import PageClient from './_components/PageClient';

export const metadata = {
    title: 'Smart AI Coach | Forge',
    description: 'Chat with your personalized AI fitness coach',
};

const page = async () => {
    const session = await auth();
    if (!session?.user?.id) redirect(ROUTES.LOGIN);

    const chats = await getChatsAction();

    return <PageClient initialChats={chats} userId={session.user.id} />;
};

export default page;
