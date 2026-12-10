import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { TABS, type TabId } from "../constants";

interface TabListProps {
    active: TabId;
    setActive: (tabId: TabId) => void;
}

export default function TabList({ active, setActive }: TabListProps) {
    return (
        <View className="bg-gradient-dark rounded-3xl p-2">
            <View className="flex-row gap-2">
                {TABS.map((tab) => {
                    const selected = tab.id === active;

                    return (
                        <TouchableOpacity
                            key={tab.id}
                            onPress={() => setActive(tab.id)}
                            activeOpacity={0.8}
                            className={`flex-1 flex-row items-center justify-center gap-2 rounded-2xl px-2 py-3 ${
                                selected
                                    ? "bg-glass shadow-glow-2"
                                    : "bg-transparent"
                            }`}
                        >
                            {tab.icon}

                            <Text
                                className={`font-medium text-white ${
                                    selected ? "opacity-100" : "opacity-70"
                                }`}
                                numberOfLines={1}
                            >
                                {tab.label}
                            </Text>

                            <View
                                className={`min-w-6 rounded-full px-2 items-center ${
                                    selected ? "bg-white/25" : "bg-white/10"
                                }`}
                            >
                                <Text className="text-xs leading-6 text-white tabular-nums">
                                    {tab.count}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}