export function getWeeklyBoundsFromAnchor(anchorStr) {
    const anchor = new Date(anchorStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysDiff = Math.floor((today - anchor) / msPerDay);
    const weeksPassed = Math.floor(daysDiff / 7);
    const cycleStart = new Date(anchor);
    cycleStart.setDate(anchor.getDate() + (weeksPassed * 7));

    const cycleEnd = new Date(cycleStart);
    cycleEnd.setDate(cycleStart.getDate() + 6);

    const formatDate = (d) => d.toISOString().split('T')[0];

    return {
        start: formatDate(cycleStart),
        end: formatDate(cycleEnd)
    };
}

export function getMonthlyBoundsFromAnchor(anchorStr) {
    const anchor = new Date(anchorStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const targetDay = anchor.getDate();
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth()
    let currentDay = today.getDate();

    let startMonth;
    let startDay;

    let cycleStart = new Date(currentYear, currentMonth, targetDay);
    if (cycleStart.getDate() !== targetDay) {
        cycleStart = new Date(currentYear, currentMonth + 1, 0); // Day 0 gets last day of current month
    }

    if (targetDay > currentDay) {
        startMonth = currentMonth - 1;
        cycleStart = new Date(currentYear, startMonth, targetDay);
        if (cycleStart.getMonth !== startMonth) {
            cycleStart = new Date(currentYear, startMonth + 1, 0);
        }
    }

    let nextMonthStart = new Date(cycleStart.getFullYear(), cycleStart.getMonth() + 1, targetDay);
        if (nextMonthStart.getDate() !== targetDay) {
            nextMonthStart = new Date(cycleStart.getFullYear(), cycleStart.getMonth() + 2, 0);
        }
        
        let cycleEnd = new Date(nextMonthStart);
        cycleEnd.setDate(cycleEnd.getDate() - 1);

        const formatDate = (d) => d.toISOString().split('T')[0];

        return {
            start: formatDate(cycleStart),
            end: formatDate(cycleEnd)
        };
}