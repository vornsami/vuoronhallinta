

export function toDateKey(date) {
    return [
        date.getUTCFullYear(),
        String(date.getUTCMonth() + 1).padStart(2, "0"),
        String(date.getUTCDate()).padStart(2, "0")
    ].join("-");
}

export function formatDate(date) {
    const weekday = new Intl.DateTimeFormat("fi-FI", {
        weekday: "short",
        timeZone: "UTC"
    }).format(date);

    return `${weekday} ${String(date.getUTCDate()).padStart(2, "0")}.${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (mins === 0) return `${hours} h`;
    if (hours === 0) return `${mins} min`;

    return `${hours} h ${mins} min`;
}
