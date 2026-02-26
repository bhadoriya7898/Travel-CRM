export const daysFromDate = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;

    const start = new Date(startDate);
    const end = new Date(endDate);

    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    const diffInMs = end.getTime() - start.getTime();

    const diffInDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays >= 0 ? diffInDays + 1 : 0;
};


export const getDateRange = (startDate, endDate) => {
    // normalize into YYYY-MM-DD (safe for JS Date parsing)
    const normalize = (dateStr) => {
        if (!dateStr) return null;
        // if already ISO or YYYY-MM-DD, leave it
        if (dateStr.includes("T") || /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            return new Date(dateStr);
        }
        // if format is DD-MM-YYYY, convert
        const parts = dateStr.split("-");
        if (parts.length === 3 && parts[2].length === 4) {
            return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
        }
        return new Date(dateStr);
    };

    const start = normalize(startDate);
    const end = normalize(endDate);

    if (isNaN(start) || isNaN(end)) {
        console.error("❌ Invalid date(s):", startDate, endDate);
        return [];
    }

    if (start > end) {
        console.warn("⚠️ Start date is after end date");
        return [];
    }

    const dates = [];
    let current = new Date(start);

    while (current <= end) {
        dates.push(new Date(current)); // push a copy
        current.setDate(current.getDate() + 1);
    }

    return dates;
};


export const fomatedDateWithWeekDay = (dateInput) => {
    const date = new Date(dateInput);
    const day = String(date.getDate()).padStart(2, '0'); // zero-padded day
    const month = date.toLocaleString('en-US', { month: 'short' }); // "Aug"
    const weekday = date.toLocaleString('en-US', { weekday: 'short' }); // "Tue"
    return `${day} ${month} - ${weekday}`;
}
