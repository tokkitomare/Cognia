import type { Group, User } from "../../../../types";
import { api } from "../../../../lib/api";
import { router } from "expo-router";
import * as Crypto from "expo-crypto";

export async function handleCreate(
    canCreate: boolean,
    user: User | null,
    groupName: string,
    shortDesc: string,
    longDesc: string,
    selectedImage: string,
) {
    if (!canCreate || !user) {
        router.push("/login");
        return;
    };

    const newGroup: Group = {
        id: Crypto.randomUUID(),
        owner_id: user.id,
        name: groupName,
        short_description: shortDesc,
        long_description: longDesc,
        members: [user.id],
        mural: [],
        picture: selectedImage,
        posts: [],
        created_at: new Date(),
        updated_at: new Date(),
    };

    await api.post("/groups", newGroup);

    return newGroup.id;
}