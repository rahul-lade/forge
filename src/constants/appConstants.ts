// ─── ROUTES ───
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    DASHBOARD: '/dashboard',
    WORKOUTS: '/workouts',
    WORKOUTS_NEW: '/workouts/new',
    NUTRITION: '/nutrition',
    GALLERY: '/gallery',
    ANALYTICS: '/analytics',
    AI_COACH: '/ai-coach',
    SETTINGS: '/settings',
    BLOG: '/blog',
    COACH_TRAINEES: '/coach/trainees',
    COACH_PLANS: '/coach/plans',
    COACH_INVITES: '/coach/invites',
} as const;

// ─── APP ───
export const APP_NAME = 'Forge';
export const APP_DESCRIPTION = 'AI-powered fitness OS — forge your body and discipline.';

// ─── LIMITS ───
export const MAX_GALLERY_PHOTOS = 500;
export const MAX_WORKOUT_SETS = 50;
export const MAX_MEALS_PER_DAY = 8;
export const MAX_WATER_LOG_ML = 10000;
export const INVITE_EXPIRY_DAYS = 7;

// ─── DEFAULTS ───
export const DEFAULT_REST_SECONDS = 90;
export const DEFAULT_SETS = 3;
export const DEFAULT_REPS = 10;
export const DEFAULT_WATER_GOAL_ML = 3000;

// ─── GAMIFICATION ───
export const XP_PER_WORKOUT = 50;
export const XP_PER_MEAL_LOG = 10;
export const XP_PER_PHOTO = 15;
export const XP_PER_STREAK_DAY = 5;
export const XP_PER_PR = 100;

// ─── AI ───
export const AI_CONTEXT_DAYS = 30;
