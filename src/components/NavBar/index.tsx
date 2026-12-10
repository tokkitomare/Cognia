import { useState } from "react";
import { View } from "react-native";

import Logo from "./parts/Logo";
import SearchBar from "./parts/SearchBar";
import Notifications from "./parts/Notifications";
// import { useAuth } from "@/contexts/AuthContext";

export default function NavBar() {
  // const { user } = useAuth();

  return (
    <View className="mt-10 shrink-0 select-none flex flex-row flex-nowrap justify-between
    items-center gap-x-4 px-4 py-4 border-b-1 border-light"
    >
      <Logo />

      <View className="flex flex-row items-center">
        <Notifications />
        <SearchBar />
      </View>
    </View>
  );
}