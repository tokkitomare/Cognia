import { Pressable } from "react-native";
import { Search } from "lucide-react-native";
import { router } from "expo-router";

export default function SearchBar() {
    return (
        <Pressable
            className="size-11 shrink-0 items-center justify-center"
            onPress={() => router.push("/search")}
        >
            <Search
                size={22}
                strokeWidth={1.5}
                color="#ffe1be"
            />
        </Pressable>
    );
}