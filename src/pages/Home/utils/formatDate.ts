
import { fullDate, formatRelativeTime } from "../constants";

export function formatDate(value: string | number | Date): string {
    const date = new Date(value);
    const diff = Math.abs(date.getTime() - Date.now());

    if (diff < 60_000) return "agora há pouco";

    if (diff < 3_600_000 || diff < 86_400_000 * 7) {
        return formatRelativeTime(date);
    }

    return fullDate.format(date);
}
