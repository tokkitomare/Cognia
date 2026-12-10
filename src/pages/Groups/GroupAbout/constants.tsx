import { BookOpen, Pin } from "lucide-react-native";
import type { ReactNode } from "react";

export type TabId = "mural" | "long_description"

export type Tab = {
    id: TabId;
    label: string;
    icon: ReactNode;
    empty: { title: string; text: string; };
};

export const TABS: Tab[] = [
    {
        id: "mural",
        label: "Mural",
        icon: <Pin strokeWidth={1.5} />,
        empty: {
            title: "Nada fixado por aqui",
            text: "Posts fixados para facilitar as coisas.",
        },
    },
    {
        id: "long_description",
        label: "Descrição longa",
        icon: <BookOpen strokeWidth={1.5} />,
        empty: {
            title: "Sem descrição",
            text: "Regras, informações e etc.",
        },
    },
];