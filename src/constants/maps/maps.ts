// ─── WORKOUT STATUS ───
export const WORKOUT_STATUS_MAP: Record<string, string> = {
    IN_PROGRESS: 'bg-forge-warning/10 text-forge-warning border-forge-warning/20',
    COMPLETED: 'bg-forge-success/10 text-forge-success border-forge-success/20',
    SKIPPED: 'bg-muted text-muted-foreground border-border',
};

// ─── BADGE TYPE ───
export const BADGE_TYPE_MAP: Record<string, string> = {
    STREAK: 'bg-forge-orange/10 text-forge-orange border-forge-orange/20',
    VOLUME: 'bg-chart-3/10 text-chart-3 border-chart-3/20',
    CONSISTENCY: 'bg-forge-success/10 text-forge-success border-forge-success/20',
    MILESTONE: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
};

// ─── EXPERIENCE ───
export const EXPERIENCE_MAP: Record<string, string> = {
    beginner: 'bg-forge-success/10 text-forge-success border-forge-success/20',
    intermediate: 'bg-forge-warning/10 text-forge-warning border-forge-warning/20',
    advanced: 'bg-forge-orange/10 text-forge-orange border-forge-orange/20',
};

// ─── MUSCLE GROUP COLORS ───
export const MUSCLE_GROUP_COLOR_MAP: Record<string, string> = {
    CHEST: 'bg-chart-1/10 text-chart-1',
    BACK: 'bg-chart-2/10 text-chart-2',
    SHOULDERS: 'bg-chart-3/10 text-chart-3',
    BICEPS: 'bg-chart-4/10 text-chart-4',
    TRICEPS: 'bg-chart-5/10 text-chart-5',
    LEGS: 'bg-forge-orange/10 text-forge-orange',
    CORE: 'bg-forge-success/10 text-forge-success',
    CARDIO: 'bg-forge-ember/10 text-forge-ember',
    FULL_BODY: 'bg-primary/10 text-primary',
};

// ─── PLAN ───
export const PLAN_MAP: Record<string, string> = {
    FREE: 'bg-muted text-muted-foreground border-border',
    PRO: 'forge-gradient text-primary-foreground',
};

// ─── MEAL TYPE ───
export const MEAL_TYPE_MAP: Record<string, string> = {
    BREAKFAST: 'bg-forge-warning/10 text-forge-warning border-forge-warning/20',
    LUNCH: 'bg-forge-success/10 text-forge-success border-forge-success/20',
    DINNER: 'bg-chart-3/10 text-chart-3 border-chart-3/20',
    SNACK: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    PRE_WORKOUT: 'bg-forge-orange/10 text-forge-orange border-forge-orange/20',
    POST_WORKOUT: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
};
