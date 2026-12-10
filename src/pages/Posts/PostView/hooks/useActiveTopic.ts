import { useState } from "react";
import type { Topic } from "../../../../types";

export function useActiveTopic(topics: Topic[]) {
    const [activeId, setActiveId] = useState<string | null>(
        topics[0]?.id ?? null
    );

    const onTopicChange = (topicId: string) => {
        setActiveId(topicId);
    };

    return {
        activeId,
        onTopicChange,
    };
}