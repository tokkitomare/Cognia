import { api } from "../lib/api";
import type { User } from "../types";
import * as Crypto from "expo-crypto";

interface UserProfile {
    email: string;
    password: string;
    display_name: string;
}

export async function saveUser(
    profile: UserProfile
): Promise<User> {
    const { data: users } = await api.get<User[]>("/users", {
        params: {
            email: profile.email,
        },
    });

    if (users.length > 0) {
        const existingUser = users[0];

        const { data } = await api.patch<User>(
            `/users/${existingUser.id}`,
            {
                ...profile,
                updated_at: new Date(),
            }
        );

        return data;
    }

    const now = new Date();

    const newUser: User = {
        id: Crypto.randomUUID(),
        ...profile,
        groups: [],
        posts: [],
        bookmarks: [],
        likes: [],
        created_at: now,
        updated_at: now,
    };

    const { data } = await api.post<User>(
        "/users",
        newUser
    );

    return data;
}