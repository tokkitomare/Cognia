import { View, Pressable, Text } from "react-native";
import { router, usePathname } from "expo-router";
import { Home, Pencil, UserGroup, Menu } from "lucide-react-native";

const navigationItems = [
    {
        label: "Início",
        path: "/",
        icon: Home,
    },
    {
        label: "Postar",
        path: "/post",
        icon: Pencil,
        protected: true,
    },
    {
        label: "Grupos",
        path: "/groups",
        icon: UserGroup,
    },
    {
        label: "Menu",
        path: "/menu",
        icon: Menu,
    },
];

export default function BottomNavBar() {
    const pathname = usePathname();

    return (
        <View className="flex-row items-center justify-around border-t border-light-elevated bg-gradient-dark">
            {navigationItems.map((item) => {
                const active = pathname === item.path;
                const Icon = item.icon;

                return (
                    <Pressable
                        key={item.path}
                        onPress={() => router.push(item.path as any)}
                        className="items-center gap-1 flex-1 py-3"
                    >
                        <Icon
                            size={23}
                            color={active ? "#ffe1be" : "#888888"}
                        />

                        <Text
                            className={`text-xs font-huninn ${
                                active ? "text-[#ffe1be]" : "text-gray-400"
                            }`}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}