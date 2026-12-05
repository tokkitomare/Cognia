import { router } from "expo-router";
import { LogIn } from "lucide-react-native";
import { Pressable } from "react-native";

export default function Login() {
    return (
        <Pressable 
            className="size-11 shrink-0 items-center justify-center"
            onPress={() => router.push("/login")}
        >
            <LogIn 
                size={22}
                strokeWidth={1.5}
                color="#ffe1be"
            />
        </Pressable>
    );
}