import { View, Text, Pressable } from "react-native";

interface TopicsSectionProps {
    topicCount: number;
    onAdd: () => void;
    onManage: () => void;
}

function formatTopicCount(count: number): string {
    if (count === 0) return "Nenhum tópico adicionado";
    if (count === 1) return "1 tópico adicionado";
    return `${count} tópicos adicionados`;
}

export default function TopicsSection({
    topicCount,
    onAdd,
    onManage,
}: TopicsSectionProps) {
    const buttonClass = ` px-8 py-3`;

    return (
        <View className="flex-1 flex-col items-center justify-center gap-5 text-center p-6 sm:p-10 rounded-3xl bg-black/45 border border-white/45 shadow-glow-5">
            <View className="flex-col gap-1 items-center">
                <Text className="font-huninn text-2xl text-white">
                    Tópicos
                </Text>

                <Text className="text-sm text-white/75">
                    {formatTopicCount(topicCount)}
                </Text>
            </View>

            <View className="flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <Pressable
                    onPress={onAdd}
                    className={`${buttonClass} items-center justify-center`}
                >
                    <Text className="text-white">
                        Adicionar tópico
                    </Text>
                </Pressable>

                <Pressable
                    onPress={onManage}
                    disabled={topicCount === 0}
                    className={`${buttonClass} items-center justify-center ${
                        topicCount === 0 ? "opacity-40" : ""
                    }`}
                >
                    <Text className="text-white">
                        Gerenciar tópicos
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}