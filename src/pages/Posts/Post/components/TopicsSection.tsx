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

    return (
        <View className="flex-1 flex-col items-center 
            justify-center gap-5 text-center p-6 sm:p-10 rounded-3xl 
            bg-dark/45 border border-light"
        >
            <View className="flex-col gap-1 items-center">
                <Text className="font-huninn text-2xl text-light">
                    Tópicos
                </Text>

                <Text className="text-sm text-light/75">
                    {formatTopicCount(topicCount)}
                </Text>
            </View>

            <View className="flex-col items-center sm:flex-row gap-3 w-full sm:w-auto">
                <Pressable
                    onPress={onAdd}
                    className={"active:bg-light/5 border border-light rounded-4xl w-1/2 py-3 items-center justify-center"}
                >
                    <Text className="text-light">
                        Adicionar tópico
                    </Text>
                </Pressable>

                <Pressable
                    onPress={onManage}
                    disabled={topicCount === 0}
                    className={`active:bg-light/5 border border-light rounded-4xl w-1/2 py-3 items-center justify-center ${
                        topicCount === 0 ? "opacity-40" : ""
                    }`}
                >
                    <Text className="text-light">
                        Gerenciar tópicos
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}