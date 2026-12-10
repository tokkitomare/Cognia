import { useState } from "react";

import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import { Pencil } from "lucide-react-native";

import { ratio, type SortOption } from "./constants";
import { useSort } from "./hooks/useSort";
import { useRequest } from "./hooks/useRequest";

import SortPosts from "./components/SortPosts";
import NoPosts from "./components/NoPosts";
import PostLink from "./components/PostLink";

export default function GroupHome() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const router = useRouter();

    const [sortBy, setSortBy] = useState<SortOption>("relevancy");

    const posts = useSort(id, sortBy);
    const authors = useRequest(posts);

    const sortedPosts =
        sortBy === "relevancy"
            ? [...posts].sort((a, b) => ratio(b) - ratio(a))
            : posts;

    return (
        <ScrollView className="flex-1 bg-white">
            <View className="w-full px-3 sm:px-5 py-2">

                {/* Cabeçalho */}
                <View className="flex-row justify-between items-center mb-4">

                    <SortPosts
                        onValueChange={setSortBy}
                        sortBy={sortBy}
                    />

                    <TouchableOpacity
                        activeOpacity={0.7}
                        className="bg-gradient-light shadow-glow-3 rounded-full h-12 w-12 items-center justify-center"
                        onPress={() =>
                            router.push({
                                pathname: "/post",
                                params: { groupId: id },
                            })
                        }
                    >
                        <Pencil
                            strokeWidth={1.5}
                            size={24}
                            color="#000"
                        />
                    </TouchableOpacity>

                </View>

                {/* Publicações */}
                {posts.length === 0 ? (
                    <NoPosts />
                ) : (
                    <View className="flex-col gap-4">

                        {sortedPosts.map((post) => (
                            <View key={post.id}>
                                <PostLink
                                    post={post}
                                    author={authors[post.owner_id]}
                                />
                            </View>
                        ))}

                    </View>
                )}

            </View>
        </ScrollView>
    );
}