import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "../../../../contexts/AuthContext";
import { createPost } from "../services/postService";
import { buildPost } from "../utils/buildPost";
import { getStoredTopics } from "../utils/topicStorage";

interface UsePublishPostParams {
    title: string;
    topicCount: number;
    onTopicsRefresh: () => Promise<void>;
    onTopicsClear: () => Promise<void>;
    group_id: string | null;
}

export function usePublishPost({
    title,
    topicCount,
    onTopicsRefresh,
    onTopicsClear,
    group_id,
}: UsePublishPostParams) {
    const { user } = useAuth();
    const router = useRouter();

    const [isPosting, setIsPosting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const isReady =
        title.trim().length > 0 &&
        topicCount > 0 &&
        !isPosting;

    const canSubmit = isReady && Boolean(user);

    async function publish() {
        if (!canSubmit || !user) return;

        setIsPosting(true);
        setError(null);

        try {
            const topics = await getStoredTopics();

            if (topics.length === 0) {
                await onTopicsRefresh();
                return;
            }

            const post = buildPost({
                owner_id: user.uuid,
                title,
                topics,
                group_id,
            });

            await createPost(post);

            await onTopicsClear();

            router.push({
                pathname: "/postview/[uuid]",
                params: {
                    uuid: post.id,
                },
            });
        } catch (err) {
            console.error("Erro ao publicar post:", err);
            setError("Não foi possível publicar o post. Tente novamente.");
        } finally {
            setIsPosting(false);
        }
    }

    return {
        isReady,
        canSubmit,
        isPosting,
        error,
        publish,
    };
}