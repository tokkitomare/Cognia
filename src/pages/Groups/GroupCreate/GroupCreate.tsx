import { useState } from "react";

import {
    View,
    ScrollView,
} from "react-native";

import { useRouter } from "expo-router";

import { useAuth } from "../../../contexts/AuthContext";
import { handleCreate } from "./handlers/handleCreate";

import GroupName from "./components/GroupName";
import GroupDescription from "./components/GroupDescription";
import GroupImage from "./components/GroupImage";
import CreateGroup from "./components/CreateGroup";

export default function GroupCreate() {
    const { user } = useAuth();
    const router = useRouter();

    const [groupName, setGroupName] = useState("");
    const [groupDesc, setGroupDesc] = useState("");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const canCreate =
        groupName.trim().length > 0 &&
        groupDesc.trim().length > 0 &&
        selectedImage !== null;

    async function handleSubmit() {
        if (!canCreate) return;

        const id = await handleCreate(
            canCreate,
            user,
            groupName,
            groupDesc,
            "groupDesc",
            selectedImage ?? "",
        );

        if (id) {
            router.push(`/group/about/${id}` as any);
        }
    }

    return (
        <ScrollView
            className="flex-1"
            contentContainerClassName="flex-grow justify-center items-center p-3 sm:p-5"
            keyboardShouldPersistTaps="handled"
        >
            <View className="w-full max-w-4xl min-h-56 flex-col gap-6 bg-gradient-light text-black p-5 sm:p-8 rounded-tl-3xl rounded-br-3xl">

                <GroupName
                    groupName={groupName}
                    onChange={setGroupName}
                />

                <View className="flex-col lg:flex-row gap-6 flex-1">

                    <GroupDescription
                        groupDesc={groupDesc}
                        onChange={setGroupDesc}
                    />

                    <GroupImage
                        setSelectedImage={setSelectedImage}
                        selectedImage={selectedImage}
                    />

                </View>

                <CreateGroup
                    canCreate={canCreate}
                    onClick={handleSubmit}
                />

            </View>
        </ScrollView>
    );
}