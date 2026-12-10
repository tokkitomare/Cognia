import type { Post, Topic } from "../../../../types";
import * as Crypto from "expo-crypto";

interface BuildPostParams {
    owner_id: string;
    title: string;
    topics: Topic[];
    group_id?: string | null;
}

export function buildPost({ owner_id, title, topics, group_id = null }: BuildPostParams): Post {
    const id = Crypto.randomUUID();

    return {
        id,
        owner_id,
        title: title.trim(),
        topics: topics.map((topic) => ({ ...topic, post_id: id })),
        likes: 0,
        views: 0,
        comments: [],
        group_id,
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: new Date()
    };
}