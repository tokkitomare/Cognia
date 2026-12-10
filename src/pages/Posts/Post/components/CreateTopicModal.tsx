
import { useCallback, useEffect, useRef, useState } from "react";
import {
    Modal,
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Topic } from "../../../../types";
import * as Crypto from "expo-crypto";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    topic?: Topic | null;
}

const TITLE_MAX = 50;
const DESC_MAX = 1500;

async function loadTopics(): Promise<Topic[]> {
    try {
        const stored = await AsyncStorage.getItem("topics");
        const parsed = JSON.parse(stored ?? "[]");

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export default function CreateTopicModal({
    isOpen,
    onClose,
    topic,
}: ModalProps) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const titleRef = useRef<TextInput>(null);

    const isEditing = Boolean(topic);

    const canSave =
        title.trim().length > 0 &&
        desc.trim().length > 0 &&
        !isSaving;

    useEffect(() => {
        if (!isOpen) return;

        setTitle(topic?.title ?? "");
        setDesc(topic?.description ?? "");

    }, [isOpen, topic]);

    const handleClose = useCallback(() => {
        setTitle("");
        setDesc("");
        onClose();
    }, [onClose]);

    const saveTopic = useCallback(async (): Promise<boolean> => {
        if (!canSave) return false;

        setIsSaving(true);

        try {
            const topics = await loadTopics();

            const cleanTitle = title.trim();
            const cleanDesc = desc.trim();

            if (topic) {
                const updated = topics.map((t) =>
                    t.id === topic.id
                        ? {
                              ...t,
                              title: cleanTitle,
                              description: cleanDesc,
                          }
                        : t
                );

                await AsyncStorage.setItem(
                    "topics",
                    JSON.stringify(updated)
                );
            } else {
                const newTopic: Topic = {
                    id: Crypto.randomUUID(),
                    title: cleanTitle,
                    description: cleanDesc,
                    post_id: null,
                    created_at: new Date(),
                    updated_at: new Date()
                };

                topics.push(newTopic);

                await AsyncStorage.setItem(
                    "topics",
                    JSON.stringify(topics)
                );
            }

            return true;
        } catch (error) {
            console.error("Erro ao salvar tópico:", error);
            return false;
        } finally {
            setIsSaving(false);
        }
    }, [canSave, title, desc, topic]);

    const handleSave = useCallback(async () => {
        if (await saveTopic()) {
            handleClose();
        }
    }, [saveTopic, handleClose]);

    return (
        <Modal
            visible={isOpen}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={handleClose}
        >
            <View className="flex-1 justify-center items-center bg-black/30 px-3">
                <Pressable
                    className="absolute inset-0"
                    onPress={handleClose}
                />

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    className="w-full max-h-[90%]"
                >
                    <View className="flex-col gap-5 p-5 bg-black/75 border border-white/45 rounded-tl-3xl rounded-br-3xl">
                        {/* Cabeçalho */}
                        <View className="flex-row items-center justify-between gap-4">
                            <Text className="font-huninn text-2xl text-white">
                                {isEditing ? "Editar tópico" : "Novo tópico"}
                            </Text>

                            <Pressable
                                onPress={handleClose}
                                accessibilityRole="button"
                                accessibilityLabel="Fechar"
                                className="w-10 h-10 items-center justify-center rounded-full bg-white/30"
                            >
                                <Text className="text-white text-xl">
                                    ×
                                </Text>
                            </Pressable>
                        </View>

                        {/* Título */}
                        <View className="flex-col gap-2">
                            <View className="flex-row items-baseline justify-between">
                                <Text className="text-sm font-medium text-white">
                                    Título
                                </Text>

                                <Text className="text-xs text-white/60">
                                    {title.length}/{TITLE_MAX}
                                </Text>
                            </View>

                            <TextInput
                                value={title}
                                onChangeText={setTitle}
                                maxLength={TITLE_MAX}
                                autoCorrect={false}
                                returnKeyType="done"
                                onSubmitEditing={handleSave}
                                placeholder="Título do tópico"
                                placeholderTextColor="rgba(255,255,255,0.5)"
                                className="w-full px-4 py-3 bg-white/10 border-b-2 border-white rounded-tl-2xl rounded-br-2xl font-huninn text-xl text-white"
                            />
                        </View>

                        {/* Descrição */}
                        <View className="flex-1 min-h-48 gap-2">
                            <View className="flex-row items-baseline justify-between">
                                <Text className="text-sm font-medium text-white">
                                    Descrição
                                </Text>

                                <Text className="text-xs text-white/60">
                                    {desc.length}/{DESC_MAX}
                                </Text>
                            </View>

                            <ScrollView
                                className="flex-1 bg-white/10 border border-white/30 rounded-b-2xl rounded-tr-2xl"
                                keyboardShouldPersistTaps="handled"
                            >
                                <TextInput
                                    value={desc}
                                    onChangeText={setDesc}
                                    maxLength={DESC_MAX}
                                    multiline
                                    textAlignVertical="top"
                                    placeholder="Descreva sobre seu tópico (suporta markdown)"
                                    placeholderTextColor="rgba(255,255,255,0.5)"
                                    className="p-4 text-sm text-white min-h-48"
                                />
                            </ScrollView>
                        </View>

                        {/* Rodapé */}
                        <View className="flex-row items-center justify-start gap-3">
                            <Pressable
                                onPress={handleClose}
                                className="px-6 py-2.5 rounded-tl-2xl rounded-br-2xl border border-white/45"
                            >
                                <Text className="text-white">
                                    Cancelar
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={handleSave}
                                disabled={!canSave}
                                className={`px-8 py-2.5 rounded-tl-2xl rounded-br-2xl bg-white ${
                                    !canSave ? "opacity-40" : ""
                                }`}
                            >
                                <Text className="font-huninn text-black">
                                    {isSaving ? "Salvando..." : "Salvar"}
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}
