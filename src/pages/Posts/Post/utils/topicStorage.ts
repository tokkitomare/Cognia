import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Topic } from "../../../../types";

const TOPICS_KEY = "topics";

async function loadList<T>(key: string): Promise<T[]> {
    try {
        const stored = await AsyncStorage.getItem(key);
        const parsed = JSON.parse(stored ?? "[]");

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export async function getStoredTopics(): Promise<Topic[]> {
    return loadList<Topic>(TOPICS_KEY);
}

export async function clearStoredTopics(): Promise<void> {
    await AsyncStorage.removeItem(TOPICS_KEY);
}