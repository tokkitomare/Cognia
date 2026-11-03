export const panels = [
    "account",
    // "privacy",
    "notifications",
    "gui",
] as const;

export type Panels = (typeof panels)[number];

export const localized: Record<Panels, string> = {
    gui: "Interface gráfica",
    account: "Conta",
    notifications: "Notificações",
    // privacy: "Privacidade"
};