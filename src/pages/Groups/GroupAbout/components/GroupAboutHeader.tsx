
import {
    View,
    Text,
    Image,
    TouchableOpacity,
} from "react-native";

import { useRouter } from "expo-router";

import type { Group } from "../../../../types";

interface GroupAboutHeaderProps {
    group: Group;
    memberCount: number;
    sendTo: string;
    canViewJoinButton: boolean;
    isMember: boolean;
    handleJoinOrLeave: () => Promise<void>;
}

export default function GroupAboutHeader({
    group,
    memberCount,
    sendTo,
    canViewJoinButton,
    isMember,
    handleJoinOrLeave,
}: GroupAboutHeaderProps) {
    const router = useRouter();

    return (
        <View className="bg-gradient-dark rounded-3xl overflow-hidden">

            {/* Banner */}
            <View className="h-24 sm:h-36 bg-glass" />

            <View className="px-4 sm:px-8 pb-5 flex-col sm:flex-row sm:items-end gap-3 sm:gap-5">

                {/* Foto do grupo */}
                <View className="-mt-10 sm:-mt-14 shrink-0 size-20 sm:size-28 rounded-full bg-glass shadow-glow-2 overflow-hidden border-4 border-white/20">
                    <Image
                        source={{ uri: group.picture }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                </View>

                {/* Informações */}
                <View className="min-w-0 flex-1">
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => router.push(sendTo as any)}
                    >
                        <Text
                            className="font-huninn text-2xl sm:text-3xl text-white"
                            numberOfLines={1}
                        >
                            {group.name}
                        </Text>
                    </TouchableOpacity>

                    <Text className="text-sm text-white/65">
                        {memberCount}{" "}
                        {memberCount === 1 ? "membro" : "membros"}
                    </Text>
                </View>

                {/* Ações */}
                <View className="flex-row gap-2 shrink-0">

                    <TouchableOpacity
                        activeOpacity={0.7}
                        className="rounded-full px-5 py-2 bg-glass shadow-glow-2 items-center justify-center"
                        onPress={() => router.push(sendTo as any)}
                    >
                        <Text className="text-sm font-medium text-white">
                            Ver grupo
                        </Text>
                    </TouchableOpacity>

                    {canViewJoinButton && (
                        <TouchableOpacity
                            activeOpacity={0.7}
                            className={`rounded-full px-5 py-2 items-center justify-center ${
                                isMember
                                    ? "border border-white/50"
                                    : "bg-glass shadow-glow-2"
                            }`}
                            onPress={handleJoinOrLeave}
                        >
                            <Text className="text-sm font-medium text-white">
                                {isMember ? "Sair do grupo" : "Entrar"}
                            </Text>
                        </TouchableOpacity>
                    )}

                </View>
            </View>
        </View>
    );
}