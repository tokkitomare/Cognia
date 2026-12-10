import { Text, TouchableOpacity, View } from "react-native";
import type { Tab } from "../constants";

interface TabSectionProps {
    current: Tab;
}

export default function TabSection({ current }: TabSectionProps) {
    return (
        <View className="flex-1 min-h-64 bg-gradient-dark rounded-3xl p-6 items-center justify-center">
            <View className="w-full max-w-sm flex-col items-center gap-4">
                <View className="w-16 h-16 rounded-full bg-glass shadow-glow-2 items-center justify-center">
                    {current.icon}
                </View>

                <Text className="font-huninn text-xl text-white text-center">
                    {current.empty.title}
                </Text>

                <Text className="text-sm text-white/70 text-center">
                    {current.empty.text}
                </Text>

                <TouchableOpacity
                    activeOpacity={0.8}
                    className="rounded-full bg-glass shadow-glow-2 px-6 py-2.5"
                >
                    <Text className="text-sm font-medium text-white text-center">
                        {current.empty.action}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}