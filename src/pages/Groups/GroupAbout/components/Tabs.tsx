import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from "react-native";

import { TABS, type TabId } from "../constants";

interface TabsProps {
    itemsByTab: Record<TabId, string[]>;
    activeTab: TabId;
    setActive: (tabId: TabId) => void;
}

export default function Tabs({
    activeTab,
    setActive,
    itemsByTab,
}: TabsProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="bg-gradient-dark rounded-3xl"
            contentContainerClassName="px-3 flex-row gap-1"
        >
            {TABS.map((tab) => {
                const selected = tab.id === activeTab;

                return (
                    <TouchableOpacity
                        key={tab.id}
                        activeOpacity={0.7}
                        onPress={() => setActive(tab.id)}
                        className={`flex-row items-center gap-2 px-4 py-3 border-b-2 ${
                            selected
                                ? "border-white"
                                : "border-transparent"
                        }`}
                    >
                        {tab.icon}

                        <Text
                            className={`font-medium ${
                                selected
                                    ? "text-white"
                                    : "text-white/70"
                            }`}
                        >
                            {tab.label}
                        </Text>

                        <View
                            className={`min-w-6 rounded-full px-2 items-center justify-center ${
                                selected
                                    ? "bg-white/25"
                                    : "bg-white/10"
                            }`}
                        >
                            <Text className="text-white text-xs leading-6">
                                {itemsByTab[tab.id].length}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
}