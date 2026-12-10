import { Pressable } from "react-native";
import { Bell, BellDot } from "lucide-react-native";
import { router } from "expo-router";
import { useState } from "react";

export default function Notifications() {
    const [newNotification, _setNewNotification] = useState(false);

    return (
        <Pressable
            className="size-11 shrink-0 items-center justify-center"
            onPress={() => router.push("/notifications")}
        >
            {newNotification ? (
                <BellDot
                    size={22}
                    strokeWidth={1.5}
                    color="#ffe1be"
                />
            ) : (
                <Bell
                    size={22}
                    strokeWidth={1.5}
                    color="#ffe1be"
                />
            )}

        </Pressable>
    );
}