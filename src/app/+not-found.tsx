import { View, Text } from "react-native";

export default function NotFound() {
    return (
        <View className="flex justify-center items-center h-full select-none">
            <View>
                <Text className="font-bold text-9xl text-[#ffe1be] text-center">404</Text>
                <Text className="text-center text-[#ffe1be]">Página não encontrada</Text>
            </View>
        </View>
    );
}