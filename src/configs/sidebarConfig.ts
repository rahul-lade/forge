import {
    LayoutDashboard,
    Dumbbell,
    UtensilsCrossed,
    ImageIcon,
    BarChart3,
    Bot,
    Settings,
    Users,
    ClipboardList,
    Mail,
} from 'lucide-react';

import { ROUTES } from '@/constants/appConstants';

interface ISidebarItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
    proOnly?: boolean;
}

interface ISidebarSection {
    title: string;
    items: Array<ISidebarItem>;
}

export const TRAINEE_SIDEBAR: Array<ISidebarSection> = [
    {
        title: 'Overview',
        items: [
            { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
        ],
    },
    {
        title: 'Training',
        items: [
            { label: 'Workouts', href: ROUTES.WORKOUTS, icon: Dumbbell },
            { label: 'Nutrition', href: ROUTES.NUTRITION, icon: UtensilsCrossed },
            { label: 'Gallery', href: ROUTES.GALLERY, icon: ImageIcon },
        ],
    },
    {
        title: 'Insights',
        items: [
            { label: 'Analytics', href: ROUTES.ANALYTICS, icon: BarChart3 },
            { label: 'AI Coach', href: ROUTES.AI_COACH, icon: Bot, proOnly: true },
        ],
    },
    {
        title: 'Account',
        items: [
            { label: 'Settings', href: ROUTES.SETTINGS, icon: Settings },
        ],
    },
];

export const COACH_SIDEBAR: Array<ISidebarSection> = [
    {
        title: 'Overview',
        items: [
            { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
        ],
    },
    {
        title: 'Training',
        items: [
            { label: 'Workouts', href: ROUTES.WORKOUTS, icon: Dumbbell },
            { label: 'Nutrition', href: ROUTES.NUTRITION, icon: UtensilsCrossed },
            { label: 'Gallery', href: ROUTES.GALLERY, icon: ImageIcon },
        ],
    },
    {
        title: 'Coaching',
        items: [
            { label: 'Trainees', href: ROUTES.COACH_TRAINEES, icon: Users },
            { label: 'Plans', href: ROUTES.COACH_PLANS, icon: ClipboardList },
            { label: 'Invites', href: ROUTES.COACH_INVITES, icon: Mail },
        ],
    },
    {
        title: 'Insights',
        items: [
            { label: 'Analytics', href: ROUTES.ANALYTICS, icon: BarChart3 },
            { label: 'AI Coach', href: ROUTES.AI_COACH, icon: Bot, proOnly: true },
        ],
    },
    {
        title: 'Account',
        items: [
            { label: 'Settings', href: ROUTES.SETTINGS, icon: Settings },
        ],
    },
];
