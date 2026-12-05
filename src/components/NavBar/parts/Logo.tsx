import { Pressable, Text } from "react-native";
import { router } from "expo-router";

export default function Logo() {
  return (
    <Pressable
      onPress={() => router.push("/")}
      accessibilityRole="link"
      accessibilityLabel="Página inicial"
      className="justify-self-start"
    >
      <Text className="text-[#ffe1be] font-huninn font-extrabold text-2xl tracking-[0.6em] select-none">
        COGNIA
      </Text>
    </Pressable>
  );
}