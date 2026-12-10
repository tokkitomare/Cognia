import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useAuth } from "../../../contexts/AuthContext";
import { useGetOldGroup } from "./hooks/useGetOldGroup";
import { handleSave } from "./handlers/handleSave";

import GroupName from "./components/GroupName";
import GroupDescription from "./components/GroupDescription";
import GroupImage from "./components/GroupImage";
import EditGroup from "./components/EditGroup";

export default function GroupCreate() {
    const { user } = useAuth();
    const { id } = useLocalSearchParams<{ id: string }>();

    const router = useRouter();

    const [newGroupName, setNewGroupName] = useState("");
    const [newGroupDesc, setNewGroupDesc] = useState("");
    const [newSelectedImage, setNewSelectedImage] = useState("");

    const oldGroup = useGetOldGroup(
        id,
        setNewGroupName,
        setNewGroupDesc,
        setNewSelectedImage,
    );

    const canEdit =
        newGroupName.trim().length > 0 &&
        newGroupDesc.trim().length > 0 &&
        newSelectedImage.length > 0;

    async function handleEdit() {
        if (
            newGroupName.trim() === oldGroup?.name.trim() &&
            newGroupDesc.trim() === oldGroup?.short_description.trim() &&
            newSelectedImage.trim() === oldGroup?.picture.trim()
        ) {
            router.push(`/group/about/${id}` as any);
            return;
        }

        const saved = await handleSave(
            id,
            canEdit,
            user,
            oldGroup,
            newGroupName,
            newGroupDesc,
            newSelectedImage,
        );

        if (saved && id) {
            router.push(`/group/about/${id}` as any);
        }
    }

    return (
        <ScrollView
            className="flex-1"
            contentContainerClassName="flex-grow justify-center items-center p-3"
            keyboardShouldPersistTaps="handled"
        >
            <View className="w-full max-w-4xl min-h-56 flex-col gap-6 bg-gradient-light text-black p-5 rounded-tl-3xl rounded-br-3xl">
                <GroupName
                    newGroupName={newGroupName}
                    onChange={setNewGroupName}
                />

                <View className="flex-col gap-6 flex-1 min-h-0">
                    <GroupDescription
                        newGroupDesc={newGroupDesc}
                        onChange={setNewGroupDesc}
                    />

                    <GroupImage
                        setNewSelectedImage={setNewSelectedImage}
                        newSelectedImage={newSelectedImage}
                    />
                </View>

                <EditGroup
                    canEdit={canEdit}
                    onClick={handleEdit}
                />
            </View>
        </ScrollView>
    );
}