import {
    View,
    Text,
    Pressable,
    Modal,
    FlatList,
} from "react-native";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react-native";

import { localized, type SortOption } from "../constants";

interface SortPostsProps {
    sortBy: SortOption;
    onValueChange: (value: SortOption) => void;
}

export default function SortPosts({
    sortBy,
    onValueChange,
}: SortPostsProps) {
    const [visible, setVisible] = useState(false);

    return (
        <View className="mb-2">
            <Pressable
                onPress={() => setVisible(true)}
                className="px-4 py-2 rounded-xl bg-glass dark-background flex-row items-center justify-center gap-2"
            >
                <Text className="text-light font-huninn">
                    {localized[sortBy]}
                </Text>

                <ChevronDown size={16} color="#ffe1be" />
            </Pressable>

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <Pressable
                    onPress={() => setVisible(false)}
                    className="flex-1 bg-black/40 justify-center items-center px-6"
                >
                    <Pressable
                        onPress={(event) => event.stopPropagation()}
                        className="w-full max-w-80 overflow-hidden rounded-xl dark-background bg-dark shadow-glow-2"
                    >
                        <Text className="px-4 pt-3 pb-2 text-sm text-light/50 text-center font-huninn">
                            Ordenar por:
                        </Text>

                        <FlatList
                            data={Object.entries(localized)}
                            keyExtractor={([key]) => key}
                            renderItem={({ item: [key, value] }) => {
                                const selected = sortBy === key;

                                return (
                                    <Pressable
                                        onPress={() => {
                                            onValueChange(key as SortOption);
                                            setVisible(false);
                                        }}
                                        className={`flex-row items-center justify-between gap-4 rounded-md px-4 py-3 ${
                                            selected
                                                ? "bg-white/10"
                                                : ""
                                        }`}
                                    >
                                        <Text
                                            className={`text-sm font-huninn ${
                                                selected
                                                    ? "text-light"
                                                    : "text-light/80"
                                            }`}
                                        >
                                            {value}
                                        </Text>

                                        {selected && (
                                            <Check
                                                size={16}
                                                color="#ffe1be"
                                            />
                                        )}
                                    </Pressable>
                                );
                            }}
                        />
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
}
