import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    Pressable,
} from "react-native";
import { router } from "expo-router";
import { Pencil } from "lucide-react-native";

import type { Post, User } from "../../types";
import { ratio, type SortOption } from "./constants";
import SortPosts from "./components/SortPosts";
import NoPosts from "./components/NoPosts";
import PostLink from "./components/PostLink";
import { useSort } from "./hooks/useSort";
import { useRequest } from "./hooks/useRequest";

export default function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [authors, setAuthors] = useState<Record<string, User>>({});
    const [sortBy, setSortBy] = useState<SortOption>("relevancy");

    useSort(sortBy, setPosts);
    useRequest(posts, setAuthors);

    const sortedPosts =
        sortBy === "relevancy"
            ? [...posts].sort((a, b) => ratio(b) - ratio(a))
            : posts;

    return (
        <ScrollView
            className="flex-1 w-full"
            contentContainerClassName="px-3 sm:px-5 py-2"
        >
            <View className="flex-row justify-between items-center mb-4">
                <SortPosts
                    sortBy={sortBy}
                    onValueChange={setSortBy}
                />

                <Pressable
                    onPress={() => router.push("/post")}
                    className="bg-gradient-light shadow-glow-3 rounded-full h-12 w-12 flex items-center justify-center active:opacity-70"
                >
                    <Pencil
                        strokeWidth={1.5}
                        size={24}
                        color="#000"
                    />
                </Pressable>
            </View>

            {posts.length === 0 ? (
                <NoPosts />
            ) : (
                <View className="flex flex-col gap-4">
                    {sortedPosts.map((post) => (
                        <PostLink
                            key={post.id}
                            post={post}
                            author={authors[post.owner_id]}
                        />
                    ))}
                </View>
            )}
        </ScrollView>
    );
}