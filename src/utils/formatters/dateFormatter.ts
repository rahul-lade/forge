export const formatRelativeDate = (date: Date): string => {
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const today = new Date();

    // Reset times to midnight for accurate day comparison
    const parsedDate = new Date(date).setHours(0, 0, 0, 0);
    const todayMdn = new Date(today).setHours(0, 0, 0, 0);

    const diffTime = parsedDate - todayMdn;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays === 1) return 'Tomorrow';
    return rtf.format(diffDays, 'day');
};

export const formatDuration = (minutes: number): string => {
    if (minutes < 60) return `${minutes} min`;
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
};

export const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
