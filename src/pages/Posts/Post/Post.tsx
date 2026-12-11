import { View } from "react-native";
import PostTitleField from "./components/PostTitleField";
import { useState } from "react";
import TopicsSection from "./components/TopicsSection";
import { useTopicsDraft } from "./hooks/useTopicsDraft";
import { useTopicModals } from "./hooks/useTopicModals";
import PublishBar from "./components/PublishBar";
import { usePublishPost } from "./hooks/usePublishPost";
import CreateTopicModal from "./components/CreateTopicModal";
import ManageTopicsModal from "./components/ManageTopicsModal";

export default function CreatePost() {
    const [postTitle, setPostTitle] = useState("");

    // const location = useLocation();
    // const groupId: string | null = location.state?.groupId ?? null;;
    const group_id = null;

    const { topicCount, refresh, clear } = useTopicsDraft();
    const modals = useTopicModals(refresh);
    const publishing = usePublishPost({
        title: postTitle,
        topicCount,
        onTopicsRefresh: refresh,
        onTopicsClear: clear,
        group_id,
    });

    return (
        <View className="main-class justify-center items-center">
            <View className="w-full max-w-4xl min-h-4/5 
                flex flex-col gap-6 bg-dark dark-background 
                p-5 sm:p-8 rounded-tl-3xl rounded-br-3xl"
            >
                <PostTitleField onChange={setPostTitle} value={postTitle} />

                <TopicsSection
                    topicCount={topicCount}
                    onAdd={modals.openCreate}
                    onManage={modals.openManage}
                />

                <PublishBar
                    isReady={publishing.isReady}
                    canSubmit={publishing.canSubmit}
                    isPosting={publishing.isPosting}
                    error={publishing.error}
                    onPublish={publishing.publish}
                    groupId={!!group_id}
                />
            </View>

            <CreateTopicModal
                isOpen={modals.isCreateOpen}
                onClose={modals.closeCreate}
                topic={modals.editingTopic}
            />

            <ManageTopicsModal
                isOpen={modals.isManageOpen}
                onClose={modals.closeManage}
                onEdit={modals.startEditing}
            />
        </View>
    );
}