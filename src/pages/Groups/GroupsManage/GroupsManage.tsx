import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";

import { useAuth } from "../../../contexts/AuthContext";
import { useFetchUser } from "./hooks/useFetchUser";
import { useFetchGroups } from "./hooks/useFetchGroups";

export default function GroupsManage() {
    const router = useRouter();

    const { user } = useAuth();

    const dbUser = useFetchUser(user);
    const groups = useFetchGroups(dbUser);

    return (
        <ScrollView
            className="flex-1"
            contentContainerClassName="p-5"
        >
            <View className="bg-glass rounded-2xl gap-4 p-5">
                <View className="flex-row flex-wrap gap-4">
                    {groups.map((v) => (
                        <View
                            key={v.id}
                            className="bg-glass rounded-2xl p-4 aspect-square shadow-glow-3"
                            style={{
                                width: "48%",
                            }}
                        >
                            <View className="ring-4 ring-white/20 bg-black/45 justify-center items-center p-5 h-[80%] rounded-2xl shadow-glow-3 mb-2">
                                <Image
                                    source={{ uri: v.picture }}
                                    className="rounded-2xl w-full h-full"
                                    resizeMode="cover"
                                />
                            </View>

                            <Text
                                className="font-huninn text-black font-semibold text-center"
                                numberOfLines={1}
                            >
                                {v.name}
                            </Text>

                            <Text
                                className="text-black text-center mb-3"
                                numberOfLines={1}
                            >
                                {v.short_description}
                            </Text>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() =>
                                    router.push(`/group/manage/${v.id}` as any)
                                }
                                className="bg-gradient-dark p-3 rounded-2xl w-full justify-center items-center"
                            >
                                <Text className="text-white font-medium text-center">
                                    Gerenciar grupo
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}