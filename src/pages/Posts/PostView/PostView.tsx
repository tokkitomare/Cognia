import { useMemo, useRef } from "react";
import {
    View,
    Text,
    ActivityIndicator,
    ScrollView,
} from "react-native";

import type { ComponentRef } from "react";

import { useLocalSearchParams } from "expo-router";

import { usePost } from "./hooks/usePost";
import { useAuthor } from "./hooks/useAuthor";
import { useActiveTopic } from "./hooks/useActiveTopic";

import PostHeader from "./components/PostHeader";
import PostContent from "./components/PostContent";
import TopicsNav from "./components/TopicsNav";

export default function PostView() {
    const { uuid } = useLocalSearchParams<{ uuid: string }>();

    const { post, status } = usePost(uuid);
    const author = useAuthor(post?.owner_id);

    const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
    const topicPositions = useRef<Record<string, number>>({});

    const topics = useMemo(() => post?.topics ?? [], [post]);
    const activeId = useActiveTopic(topics);

    const scrollToTopic = (topicId: string) => {
        const position = topicPositions.current[topicId];

        if (position !== undefined) {
            scrollRef.current?.scrollTo({
                y: position,
                animated: true,
            });
        }
    };

    if (status === "loading") {
        return (
            <View className="flex-1 items-center justify-center p-5">
                <ActivityIndicator size="large" />
                <Text className="mt-3 text-gray-500">
                    Carregando...
                </Text>
            </View>
        );
    }

    if (status === "error" || !post) {
        return (
            <View className="flex-1 p-5">
                <Text className="text-red-500">
                    Não foi possível carregar o post.
                </Text>
            </View>
        );
    }

    return (
        <ScrollView
            ref={scrollRef}
            className="flex-1"
            contentContainerClassName="px-3 pb-10"
        >
            {author && (
                <PostHeader
                    user={author}
                    title={post.title}
                    date={post.created_at}
                />
            )}

            <View className="gap-6">
                <PostContent
                    topics={topics}
                    onTopicLayout={(id, y) => {
                        topicPositions.current[id] = y;
                    }}
                />

                {topics.length > 0 && (
                    <TopicsNav
                        topics={topics}
                        activeId={activeId.activeId}
                        onTopicPress={scrollToTopic}
                    />
                )}
            </View>
        </ScrollView>
    );
}