import type { Post } from "../../../types";

export type SortOption = "relevancy" | "likes" | "views" | "newer" | "older";

// DATE

export const fullDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
});

// export const relative = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

export function formatRelativeTime(date: Date | string) {
    const diff = new Date(date).getTime() - Date.now();

    const seconds = Math.round(diff / 1000);
    const minutes = Math.round(seconds / 60);
    const hours = Math.round(minutes / 60);
    const days = Math.round(hours / 24);

    if (Math.abs(seconds) < 60) return "agora";

    if (Math.abs(minutes) < 60) {
        return `${Math.abs(minutes)} min ${minutes > 0 ? "depois" : "atrás"}`;
    }

    if (Math.abs(hours) < 24) {
        return `${Math.abs(hours)} h ${hours > 0 ? "depois" : "atrás"}`;
    }

    return `${Math.abs(days)} dias ${days > 0 ? "depois" : "atrás"}`;
}


// SORT

export const localized: Record<SortOption, string> = {
    relevancy: "Relevância",
    likes: "Curtidas",
    views: "Visualizações",
    newer: "Mais Recentes",
    older: "Mais Antigos",
};

export const serverSort = {
    likes: { _sort: "likes", _order: "desc" },
    views: { _sort: "views", _order: "desc" },
    newer: { _sort: "date", _order: "desc" },
    older: { _sort: "date", _order: "asc" },
} as const;

export const ratio = (p: Post) => (p.views > 0 ? p.likes / p.views : 0);