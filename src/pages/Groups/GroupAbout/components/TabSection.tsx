
import { View, Text, ScrollView } from "react-native";

import { type Tab } from "../constants";

interface TabSectionProps {
    current: Tab;
    items: string[];
}

export default function TabSection({
    current,
    items,
}: TabSectionProps) {
    return (
        <View
            className="min-h-64 flex-col gap-3"
        >
            {items.length === 0 ? (
                <View className="flex-1 min-h-64 bg-gradient-dark rounded-3xl p-6 flex-col items-center justify-center gap-4">

                    <View className="size-16 rounded-full bg-glass shadow-glow-2 items-center justify-center">
                        {current.icon}
                    </View>

                    <Text className="font-huninn text-xl text-white text-center">
                        {current.empty.title}
                    </Text>

                    <Text className="text-sm text-white/70 text-center">
                        {current.empty.text}
                    </Text>

                </View>
            // ) : current.id === "regras" ? (
            //     <View className="bg-gradient-dark rounded-3xl overflow-hidden">

            //         {items.map((item, i) => (
            //             <View
            //                 key={i}
            //                 className="flex-row gap-4 px-5 py-4 border-b border-white/10"
            //             >
            //                 <Text className="font-huninn text-white/65">
            //                     {i + 1}.
            //                 </Text>

            //                 <Text className="flex-1 text-white">
            //                     {item}
            //                 </Text>
            //             </View>
            //         ))}

            //     </View>
            // ) : (
            ) : (
                <View className="flex-col gap-3">

                    {items.map((item, i) => (
                        <View
                            key={i}
                            className="bg-gradient-dark rounded-3xl p-4 sm:p-5 flex-row gap-4"
                        >
                            <View className="size-10 shrink-0 rounded-full bg-glass shadow-glow-2 items-center justify-center">
                                {current.icon}
                            </View>

                            <View className="flex-1 min-w-0">

                                {current.id === "mural" && (
                                    <Text className="text-xs text-white/65 mb-1">
                                        Fixado
                                    </Text>
                                )}

                                <Text className="text-white">
                                    {item}
                                </Text>

                            </View>
                        </View>
                    ))}

                </View>
            )}
        </View>
    );
}
