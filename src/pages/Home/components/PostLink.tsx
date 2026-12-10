
import { View, Text, Image, Pressable } from "react-native";
import { router } from "expo-router";

import type { Post, User } from "../../../types";
import { fullDate } from "../constants";
import { formatDate } from "../utils/formatDate";

interface PostLinkProps {
    post: Post;
    author: User;
}

export default function PostLink({ post, author }: PostLinkProps) {
    return (
        <Pressable
            onPress={() => router.push(`/postview/${post.id}`)}
            className="p-5 rounded-2xl bg-white/35 border border-white/30 shadow-glow-3 active:bg-white/50"
        >
            <View className="flex flex-col gap-3">
                <View className="flex-row items-center gap-3">
                    {/* <View className="relative size-10 rounded-full bg-glass shadow-glow-2 overflow-hidden flex items-center justify-center">
                        {author?.photoUrl ? (
                            <Image
                                key={author.photoUrl}
                                source={{
                                    uri: author.photoUrl,
                                }}
                                resizeMode="cover"
                                className="absolute inset-0 w-full h-full"
                                onError={() => {
                                    console.error(
                                        "Falha ao carregar foto:",
                                        author.photoUrl
                                    );
                                }}
                            />
                        ) : null}
                    </View> */}

                    <View className="min-w-0 flex-1">
                        <Text
                            numberOfLines={1}
                            className="font-semibold text-white"
                        >
                            {author?.display_name ?? "Anônimo"}
                        </Text>

                        <Text className="text-sm text-white/65">
                            {formatDate(post.created_at)}
                        </Text>
                    </View>
                </View>

                <Text className="text-xl font-bold leading-snug text-white">
                    {post.title}
                </Text>
            </View>
        </Pressable>
    );
}