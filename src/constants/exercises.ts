// ─── EXERCISE LIBRARY ─────────────────────────────
// Curated exercise database covering all MuscleGroup enums.
// Used for seeding the database and powering the exercise picker.

interface IExerciseSeed {
    name: string;
    muscleGroup: 'CHEST' | 'BACK' | 'SHOULDERS' | 'BICEPS' | 'TRICEPS' | 'LEGS' | 'CORE' | 'CARDIO' | 'FULL_BODY';
    equipment: string | null;
    instructions: string;
}

export const EXERCISE_LIBRARY: Array<IExerciseSeed> = [
    // ─── CHEST ────────────────────────────────
    { name: 'Barbell Bench Press', muscleGroup: 'CHEST', equipment: 'barbell', instructions: 'Lie flat on bench, grip bar slightly wider than shoulder-width. Lower to mid-chest, press up to lockout.' },
    { name: 'Incline Barbell Press', muscleGroup: 'CHEST', equipment: 'barbell', instructions: 'Set bench to 30-45°. Grip bar shoulder-width, lower to upper chest, press to lockout.' },
    { name: 'Dumbbell Bench Press', muscleGroup: 'CHEST', equipment: 'dumbbell', instructions: 'Lie flat, press dumbbells from chest level to full extension. Keep slight arch in back.' },
    { name: 'Incline Dumbbell Press', muscleGroup: 'CHEST', equipment: 'dumbbell', instructions: 'Set bench to 30-45°. Press dumbbells from upper chest to full extension.' },
    { name: 'Dumbbell Fly', muscleGroup: 'CHEST', equipment: 'dumbbell', instructions: 'Lie flat, hold dumbbells above chest. Lower with slight elbow bend in arc motion, squeeze back up.' },
    { name: 'Cable Crossover', muscleGroup: 'CHEST', equipment: 'cable', instructions: 'Stand between cables set high. Step forward, bring handles together in front of chest with slight bend in elbows.' },
    { name: 'Chest Dip', muscleGroup: 'CHEST', equipment: 'bodyweight', instructions: 'Lean forward on dip bars, lower until upper arms parallel to floor, press back up.' },
    { name: 'Push-Up', muscleGroup: 'CHEST', equipment: 'bodyweight', instructions: 'Hands shoulder-width, body straight. Lower chest to floor, push back up.' },

    // ─── BACK ─────────────────────────────────
    { name: 'Barbell Deadlift', muscleGroup: 'BACK', equipment: 'barbell', instructions: 'Stand hip-width, grip bar outside knees. Drive through heels, extend hips and knees simultaneously.' },
    { name: 'Barbell Bent-Over Row', muscleGroup: 'BACK', equipment: 'barbell', instructions: 'Hinge at hips ~45°, pull bar to lower chest. Squeeze shoulder blades at top.' },
    { name: 'Pull-Up', muscleGroup: 'BACK', equipment: 'bodyweight', instructions: 'Hang from bar overhand grip, pull chin above bar. Control the descent.' },
    { name: 'Chin-Up', muscleGroup: 'BACK', equipment: 'bodyweight', instructions: 'Hang from bar underhand grip, pull chin above bar. Emphasizes biceps more than pull-up.' },
    { name: 'Lat Pulldown', muscleGroup: 'BACK', equipment: 'cable', instructions: 'Sit at lat pulldown machine, grip bar wide. Pull to upper chest, squeeze lats.' },
    { name: 'Seated Cable Row', muscleGroup: 'BACK', equipment: 'cable', instructions: 'Sit upright, pull handle to lower chest. Keep back straight, squeeze shoulder blades.' },
    { name: 'Dumbbell Row', muscleGroup: 'BACK', equipment: 'dumbbell', instructions: 'One hand on bench, pull dumbbell to hip. Keep elbow close to body.' },
    { name: 'T-Bar Row', muscleGroup: 'BACK', equipment: 'barbell', instructions: 'Straddle the bar, grip V-handle. Pull to chest keeping back at 45°.' },

    // ─── SHOULDERS ────────────────────────────
    { name: 'Overhead Press', muscleGroup: 'SHOULDERS', equipment: 'barbell', instructions: 'Stand tall, press bar from front shoulders to overhead lockout. Brace core throughout.' },
    { name: 'Dumbbell Shoulder Press', muscleGroup: 'SHOULDERS', equipment: 'dumbbell', instructions: 'Seated or standing, press dumbbells from shoulder height to overhead.' },
    { name: 'Lateral Raise', muscleGroup: 'SHOULDERS', equipment: 'dumbbell', instructions: 'Stand tall, raise dumbbells to sides until arms parallel to floor. Slight bend in elbows.' },
    { name: 'Front Raise', muscleGroup: 'SHOULDERS', equipment: 'dumbbell', instructions: 'Stand tall, raise dumbbells in front to shoulder height. Alternate or together.' },
    { name: 'Face Pull', muscleGroup: 'SHOULDERS', equipment: 'cable', instructions: 'Set cable high, pull rope to face with elbows high. Squeeze rear delts.' },
    { name: 'Reverse Fly', muscleGroup: 'SHOULDERS', equipment: 'dumbbell', instructions: 'Bent over, raise dumbbells to sides. Focus on rear delts and rhomboids.' },
    { name: 'Arnold Press', muscleGroup: 'SHOULDERS', equipment: 'dumbbell', instructions: 'Start palms facing you, rotate as you press overhead. Full range of motion.' },

    // ─── BICEPS ───────────────────────────────
    { name: 'Barbell Curl', muscleGroup: 'BICEPS', equipment: 'barbell', instructions: 'Stand tall, curl bar from thighs to shoulders. Keep elbows pinned to sides.' },
    { name: 'Dumbbell Curl', muscleGroup: 'BICEPS', equipment: 'dumbbell', instructions: 'Stand or sit, curl dumbbells from sides to shoulders. Can alternate arms.' },
    { name: 'Hammer Curl', muscleGroup: 'BICEPS', equipment: 'dumbbell', instructions: 'Neutral grip (palms facing each other), curl to shoulders. Targets brachialis.' },
    { name: 'Preacher Curl', muscleGroup: 'BICEPS', equipment: 'barbell', instructions: 'Rest upper arms on preacher pad, curl bar up. Full stretch at bottom.' },
    { name: 'Cable Curl', muscleGroup: 'BICEPS', equipment: 'cable', instructions: 'Stand at low cable, curl handle to shoulders. Constant tension throughout.' },
    { name: 'Incline Dumbbell Curl', muscleGroup: 'BICEPS', equipment: 'dumbbell', instructions: 'Sit on incline bench, curl dumbbells from full stretch. Great for long head.' },
    { name: 'Concentration Curl', muscleGroup: 'BICEPS', equipment: 'dumbbell', instructions: 'Sit, brace elbow inside thigh, curl dumbbell. Isolates bicep peak.' },

    // ─── TRICEPS ──────────────────────────────
    { name: 'Close-Grip Bench Press', muscleGroup: 'TRICEPS', equipment: 'barbell', instructions: 'Lie flat, grip bar shoulder-width or narrower. Press focusing on triceps.' },
    { name: 'Tricep Dip', muscleGroup: 'TRICEPS', equipment: 'bodyweight', instructions: 'Upright torso on dip bars, lower and press up focusing on triceps.' },
    { name: 'Skull Crusher', muscleGroup: 'TRICEPS', equipment: 'barbell', instructions: 'Lie flat, lower bar to forehead by bending elbows. Extend back to lockout.' },
    { name: 'Tricep Pushdown', muscleGroup: 'TRICEPS', equipment: 'cable', instructions: 'Stand at high cable, push bar/rope down to full extension. Keep elbows fixed.' },
    { name: 'Overhead Tricep Extension', muscleGroup: 'TRICEPS', equipment: 'dumbbell', instructions: 'Hold dumbbell overhead with both hands, lower behind head. Extend to lockout.' },
    { name: 'Tricep Kickback', muscleGroup: 'TRICEPS', equipment: 'dumbbell', instructions: 'Bent over, extend dumbbell back until arm straight. Squeeze at top.' },

    // ─── LEGS ─────────────────────────────────
    { name: 'Barbell Back Squat', muscleGroup: 'LEGS', equipment: 'barbell', instructions: 'Bar on upper back, squat to parallel or below. Drive through heels, keep chest up.' },
    { name: 'Front Squat', muscleGroup: 'LEGS', equipment: 'barbell', instructions: 'Bar on front delts, squat to depth. Keeps torso more upright than back squat.' },
    { name: 'Leg Press', muscleGroup: 'LEGS', equipment: 'machine', instructions: 'Sit in leg press, feet shoulder-width on platform. Press to extension, control descent.' },
    { name: 'Romanian Deadlift', muscleGroup: 'LEGS', equipment: 'barbell', instructions: 'Stand tall, hinge at hips lowering bar along legs. Feel hamstring stretch, stand back up.' },
    { name: 'Bulgarian Split Squat', muscleGroup: 'LEGS', equipment: 'dumbbell', instructions: 'Rear foot on bench, squat with front leg to depth. Keep torso upright.' },
    { name: 'Walking Lunge', muscleGroup: 'LEGS', equipment: 'dumbbell', instructions: 'Step forward into lunge, alternate legs. Keep front knee over ankle.' },
    { name: 'Leg Curl', muscleGroup: 'LEGS', equipment: 'machine', instructions: 'Lie prone on machine, curl pad towards glutes. Squeeze hamstrings at top.' },
    { name: 'Leg Extension', muscleGroup: 'LEGS', equipment: 'machine', instructions: 'Sit on machine, extend legs to lockout. Control the negative.' },
    { name: 'Calf Raise', muscleGroup: 'LEGS', equipment: 'machine', instructions: 'Stand on platform edge, raise heels as high as possible. Full stretch at bottom.' },
    { name: 'Hip Thrust', muscleGroup: 'LEGS', equipment: 'barbell', instructions: 'Upper back on bench, bar on hips. Drive hips to full extension, squeeze glutes.' },
    { name: 'Hack Squat', muscleGroup: 'LEGS', equipment: 'machine', instructions: 'Stand in hack squat machine, squat to depth. Emphasizes quads.' },
    { name: 'Goblet Squat', muscleGroup: 'LEGS', equipment: 'dumbbell', instructions: 'Hold dumbbell at chest, squat to depth. Great for learning squat form.' },

    // ─── CORE ─────────────────────────────────
    { name: 'Plank', muscleGroup: 'CORE', equipment: 'bodyweight', instructions: 'Forearms and toes on floor, body straight. Hold position, brace core.' },
    { name: 'Hanging Leg Raise', muscleGroup: 'CORE', equipment: 'bodyweight', instructions: 'Hang from bar, raise legs to parallel or higher. Control the movement.' },
    { name: 'Cable Woodchop', muscleGroup: 'CORE', equipment: 'cable', instructions: 'Set cable high or low, rotate torso pulling across body. Anti-rotation focus.' },
    { name: 'Ab Wheel Rollout', muscleGroup: 'CORE', equipment: 'ab wheel', instructions: 'Kneel, roll wheel forward extending body. Pull back using core, no hip sag.' },
    { name: 'Russian Twist', muscleGroup: 'CORE', equipment: 'bodyweight', instructions: 'Sit with feet off floor, rotate torso side to side. Can hold weight for resistance.' },
    { name: 'Bicycle Crunch', muscleGroup: 'CORE', equipment: 'bodyweight', instructions: 'Lie flat, bring opposite elbow to knee alternating. Full extension on each rep.' },

    // ─── CARDIO ───────────────────────────────
    { name: 'Treadmill Run', muscleGroup: 'CARDIO', equipment: 'machine', instructions: 'Set pace and incline. Maintain consistent effort for target duration.' },
    { name: 'Rowing Machine', muscleGroup: 'CARDIO', equipment: 'machine', instructions: 'Drive with legs, lean back, pull to chest. Return in reverse order.' },
    { name: 'Jump Rope', muscleGroup: 'CARDIO', equipment: 'jump rope', instructions: 'Light bounce on balls of feet, turn rope with wrists. Maintain rhythm.' },
    { name: 'Battle Ropes', muscleGroup: 'CARDIO', equipment: 'battle ropes', instructions: 'Alternate arms creating waves in ropes. Full-body conditioning.' },
    { name: 'Stair Climber', muscleGroup: 'CARDIO', equipment: 'machine', instructions: 'Step at consistent pace. Hands lightly on rails for balance only.' },

    // ─── FULL BODY ────────────────────────────
    { name: 'Barbell Clean and Press', muscleGroup: 'FULL_BODY', equipment: 'barbell', instructions: 'Clean bar to shoulders, then press overhead. Explosive pull, controlled press.' },
    { name: 'Kettlebell Swing', muscleGroup: 'FULL_BODY', equipment: 'kettlebell', instructions: 'Hinge at hips, swing kettlebell to chest height using hip drive. Control descent.' },
    { name: 'Burpee', muscleGroup: 'FULL_BODY', equipment: 'bodyweight', instructions: 'Drop to floor, chest touches, push up, jump with hands overhead. Continuous movement.' },
    { name: 'Thrusters', muscleGroup: 'FULL_BODY', equipment: 'barbell', instructions: 'Front squat into overhead press in one fluid motion. Full range both directions.' },
];
