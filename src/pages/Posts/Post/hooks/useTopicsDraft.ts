import { useCallback, useEffect, useState } from "react";
import { clearStoredTopics, getStoredTopics } from "../utils/topicStorage";

/** Controla o rascunho de tópicos guardado no AsyncStorage. */
export function useTopicsDraft() {
    const [topicCount, setTopicCount] = useState(0);

    const refresh = useCallback(async () => {
        const topics = await getStoredTopics();
        setTopicCount(topics.length);
    }, []);

    const clear = useCallback(async () => {
        await clearStoredTopics();
        setTopicCount(0);
    }, []);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return { topicCount, refresh, clear };
}