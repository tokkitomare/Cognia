import {
    View,
    Text,
    TouchableOpacity,
} from "react-native";

import type { Group } from "../../../../types";
import type { TabId } from "../constants";

interface SideBarProps {
    group: Group;
    memberCount: number;
    itemsByTab: Record<TabId, string[]>;
    canViewJoinButton: boolean;
    handleJoinOrLeave: () => Promise<void>;
    isMember: boolean;
}

export default function SideBar({
    group,
    memberCount,
    itemsByTab,
    canViewJoinButton,
    handleJoinOrLeave,
    isMember,
}: SideBarProps) {

    return (
        <View className="flex-col gap-4 sm:gap-5">

            <View className="bg-gradient-dark rounded-3xl overflow-hidden">

                <View className="bg-glass px-5 py-3">
                    <Text className="font-huninn text-lg text-white">
                        Sobre o grupo
                    </Text>
                </View>

                <View className="p-5 flex-col gap-4">

                    <Text className="text-white">
                        {group.short_description ||
                            "Este grupo ainda não tem descrição."}
                    </Text>

                    <View className="flex-row gap-3 border-t border-white/10 pt-4">

                        <View className="flex-1">
                            <Text className="font-huninn text-2xl text-white">
                                {memberCount}
                            </Text>

                            <Text className="text-sm text-white/65">
                                {memberCount === 1
                                    ? "membro"
                                    : "membros"}
                            </Text>
                        </View>

                    </View>

                    {canViewJoinButton && (
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className={`w-full rounded-full px-5 py-2 items-center justify-center ${
                                isMember
                                    ? "border border-white/50"
                                    : "bg-glass shadow-glow-2"
                            }`}
                            onPress={handleJoinOrLeave}
                        >
                            <Text className="text-white font-medium">
                                {isMember
                                    ? "Sair do grupo"
                                    : "Entrar no grupo"}
                            </Text>
                        </TouchableOpacity>
                    )}

                </View>
            </View>

        </View>
    );
}