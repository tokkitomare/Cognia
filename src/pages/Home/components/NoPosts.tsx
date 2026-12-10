import { View, Text } from "react-native";

export default function NoPosts() {
    return (
        <View className="mt-2 p-8 rounded-2xl bg-glass shadow-glow-3 border border-white/30 text-center flex flex-col items-center gap-2">
            <Text className="text-xl font-bold">Nenhuma publicação ainda</Text>
            <Text className="text-sm opacity-70">
                Quando alguém publicar, os posts aparecem aqui.
            </Text>
        </View>
    );
}