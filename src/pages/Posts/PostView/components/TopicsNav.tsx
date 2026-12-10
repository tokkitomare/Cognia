import { View, Text, Pressable } from "react-native";
import type { TopicsNavProps } from "../interfaces";
import { linkActive, linkBase, linkIdle } from "../style";

interface Props extends TopicsNavProps {
    onTopicPress: (topicId: string) => void;
}

export default function TopicsNav({
    topics,
    activeId,
    onTopicPress,
}: Props) {
    return (
        <View className="bg-glass text-white p-3 rounded-tl-3xl rounded-br-3xl shadow-glow-3">
            <Text className="px-3 pt-2 pb-3 font-huninn text-lg text-white">
                Neste post
            </Text>

            <View className="gap-1">
                {topics.map((topic) => {
                    const isCurrent = topic.id === activeId;

                    return (
                        <Pressable
                            key={topic.id}
                            onPress={() => onTopicPress(topic.id)}
                            className={`${linkBase} ${
                                isCurrent ? linkActive : linkIdle
                            }`}
                        >
                            <Text className="text-white">
                                {topic.title}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}