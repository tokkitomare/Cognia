import type { User } from "../../../../types";
import type { Group } from "../../../../types";
import { api } from "../../../../lib/api";
import { router } from "expo-router";

export async function handleJoinOrLeaveService(
    user: User | null,
    group: Group | null,
    member: boolean,
    id: string | undefined
) {
        if (!user) {
            router.push("/login");
            return;
        };

        if (!group) return;

        const currentGroups = user?.groups ?? [];
        const currentMembers = group.members ?? [];

        const updateUser = member
            ? currentGroups.filter((group) => group !== id)
            : [...currentGroups, id];

        await api.patch(`/users/${user?.id}`, {
            groups: updateUser,
        });

        const updateGroup = member
            ? currentMembers.filter((member) => member !== user?.id)
            : [...currentMembers, user?.id];

        await api.patch(`/groups/${id}`, {
            members: updateGroup,
        });

        window.location.reload();
    }