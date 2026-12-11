import { View, Text, Image, Pressable } from "react-native";
import { router } from "expo-router";

import type { Post, User } from "../../../types";
import { formatDate } from "../utils/formatDate";

import { Heart, MessageCircle } from "lucide-react-native";

interface PostLinkProps {
    post: Post;
    author: User;
}

export default function PostLink({ post, author }: PostLinkProps) {
    return (
        <Pressable
            onPress={() => router.push(`/postview/${post.id}`)}
            className="p-5 rounded-2xl bg-dark dark-background active:bg-dark/50"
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
                            className="font-semibold text-light"
                        >
                            {author?.display_name ?? "Anônimo"}
                        </Text>

                        <Text className="text-sm text-light/65">
                            {formatDate(post.created_at)}
                        </Text>
                    </View>
                </View>

                <Text className="text-xl font-bold leading-snug text-light">
                    {post.title}
                </Text>

                <View className="border-t border-light flex flex-row items-center pt-5 gap-5">
                    <View>
                        <Heart size={16} color="#ffe1be" />
                        <Text className="text-light text-center">{post.likes}</Text>
                    </View>

                    <View>
                        <MessageCircle size={16} color="#ffe1be" />
                        <Text className="text-light text-center">{post.comments.length}</Text>
                    </View>
                </View>
            </View>
        </Pressable>
    );
}