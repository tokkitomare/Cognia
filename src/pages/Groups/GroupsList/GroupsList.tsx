import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    useWindowDimensions,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useFetchGroups } from "./hooks/useFetchGroups";

export default function Groups() {
    const groups = useFetchGroups();
    const navigation = useNavigation<any>();

    const { width } = useWindowDimensions();

    const columns = Math.min(groups.length || 1, 2);
    const gap = 16;
    const padding = 20;

    const cardWidth =
        (width - padding * 2 - gap * (columns - 1) - 32) / columns;

    return (
        <ScrollView className="flex-1 bg-white">
            <View className="p-5">
                <Text className="text-2xl font-bold text-black mb-5">
                    Grupos - BloGO
                </Text>

                <View className="bg-white/50 rounded-2xl p-4 flex-row flex-wrap gap-4 justify-center">
                    {groups.map((v) => (
                        <View
                            key={v.id}
                            style={{ width: cardWidth }}
                            className="bg-white/70 rounded-2xl p-3 aspect-square shadow-lg"
                        >
                            <View className="h-[55%] bg-black/45 rounded-2xl p-2 mb-2">
                                <Image
                                    source={{ uri: v.picture }}
                                    className="w-full h-full rounded-2xl"
                                    resizeMode="cover"
                                />
                            </View>

                            <Text
                                className="text-black font-semibold text-center"
                                numberOfLines={1}
                            >
                                {v.name}
                            </Text>

                            <Text
                                className="text-black text-center text-xs mb-2"
                                numberOfLines={1}
                            >
                                {v.short_description}
                            </Text>

                            <TouchableOpacity
                                className="bg-neutral-900 p-3 rounded-2xl w-full items-center justify-center"
                                onPress={() =>
                                    navigation.navigate("GroupAbout", {
                                        id: v.id,
                                    })
                                }
                            >
                                <Text className="text-white font-semibold">
                                    Ver grupo
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}
