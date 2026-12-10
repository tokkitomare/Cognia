import { useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { useAuth } from "../../contexts/AuthContext";
import { useFetchUser } from "./hooks/useFetchUser";
import { defaultUser, TABS, type TabId } from "./constants";

import ProfileHeader from "./components/ProfileHeader";
import TabList from "./components/TabList";
import TabSection from "./components/TabSection";

export default function UserProfile() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const userData = useFetchUser(id ?? "inexistente");
    const user = userData ?? defaultUser;

    const [active, setActive] = useState<TabId>("grupos");
    const current = TABS.find((t) => t.id === active)!;

    const { loading } = useAuth();

    if (loading) {
        return (
            <View className="flex-1 p-5">
                <Text className="text-black">Carregando...</Text>
            </View>
        );
    }

    if (!user) {
        return (
            <View className="flex-1 p-5">
                <Text className="text-black">Você não está logado</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 w-full p-3 sm:p-5">
            <View className="flex-1 w-full bg-gradient-light rounded-tl-[32px] rounded-br-[32px] p-3 sm:p-6 flex-col gap-4 sm:gap-5">
                <ProfileHeader user={user} />

                <TabList
                    active={active}
                    setActive={setActive}
                />

                <TabSection current={current} />
            </View>
        </View>
    );
}