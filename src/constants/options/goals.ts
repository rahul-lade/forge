export const GOAL_OPTIONS = [
    { value: 'bulk', label: 'Bulk', description: 'Build muscle mass' },
    { value: 'cut', label: 'Cut', description: 'Lose fat, keep muscle' },
    { value: 'maintain', label: 'Maintain', description: 'Stay at current weight' },
    { value: 'recomp', label: 'Recomp', description: 'Lose fat & build muscle' },
    { value: 'strength', label: 'Strength', description: 'Maximize strength' },
    { value: 'endurance', label: 'Endurance', description: 'Improve stamina' },
] as const;

export const EXPERIENCE_OPTIONS = [
    { value: 'beginner', label: 'Beginner', description: 'Less than 1 year' },
    { value: 'intermediate', label: 'Intermediate', description: '1–3 years' },
    { value: 'advanced', label: 'Advanced', description: '3+ years' },
] as const;
