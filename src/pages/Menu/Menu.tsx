import { View, Text, Pressable } from "react-native";
import { User, Settings, LogIn, LogOut } from "lucide-react-native";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";

export default function Search() {
    const { user, logout } = useAuth();

    const options = [
        {
            label: "Perfil",
            icon: User,
            onPress: () => router.push("/profile"),
        },
    ];

    return (
        <View className="main-class flex-col justify-center items-center gap-5">
            {options.map((option, index) => {
                const Icon = option.icon;

                return (
                    <Pressable
                        key={index}
                        onPress={option.onPress}
                        className="w-4/5 aspect-square flex-1 justify-center items-center rounded-4xl dark-background bg-dark gap-4 active:opacity-70"
                    >
                        <Icon color="#ffe1be" size={32} strokeWidth={1.7} />

                        <Text className="text-light text-base font-semibold">
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}

            <Pressable
                className="w-4/5 aspect-square flex-1 justify-center items-center rounded-4xl dark-background bg-dark gap-4 active:opacity-70"
                onPress={() => {
                    if (user) {
                        void logout();
                        router.push("/login");
                    } else {
                        router.push("/login");
                    }
                }}
            >
                {user ? (
                    <LogOut color="#ffe1be" size={32} strokeWidth={1.7} />
                ) : (
                    <LogIn color="#ffe1be" size={32} strokeWidth={1.7} />
                )}

                <Text className="text-light text-base font-semibold">
                    {user ? "Sair" : "Entrar"}
                </Text>
            </Pressable>
        </View>
    );
}