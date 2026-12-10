import { View, Text } from "react-native";
import type { Topic } from "../../../../types";

interface PostContentProps {
    topics: Topic[];
    onTopicLayout: (id: string, y: number) => void;
}

export default function PostContent({
    topics,
    onTopicLayout,
}: PostContentProps) {
    return (
        <View className="bg-glass rounded-tl-3xl rounded-br-3xl p-5 gap-12">
            {topics.length === 0 ? (
                <Text className="opacity-70">
                    Este post ainda não tem conteúdo.
                </Text>
            ) : (
                topics.map((topic) => (
                    <View
                        key={topic.id}
                        onLayout={(event) => {
                            onTopicLayout(
                                topic.id,
                                event.nativeEvent.layout.y
                            );
                        }}
                    >
                        <Text className="font-huninn font-bold text-2xl mb-4">
                            {topic.title}
                        </Text>

                        <Text className="leading-relaxed">
                            {topic.description}
                        </Text>
                    </View>
                ))
            )}
        </View>
    );
}