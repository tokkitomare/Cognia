import { Slot, Redirect } from "expo-router";
// import { useAuth } from "@/contexts/AuthContext";

export default function GuestsLayout() {
    // const { user, loading } = useAuth();

    // if (loading) return null;

    // if (user) {
    //     return <Redirect href="/(everyone)" />;
    // }

    return <Slot />;
}