
import { useEffect, useState } from "react";
import {
    Modal,
    View,
    Text,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Topic } from "../../../../types";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    onEdit: (topic: Topic) => void;
}

async function loadTopics(): Promise<Topic[]> {
    try {
        const stored = await AsyncStorage.getItem("topics");
        const parsed = JSON.parse(stored ?? "[]");

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export default function ManageTopicsModal({
    isOpen,
    onClose,
    onEdit,
}: ModalProps) {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [confirmingId, setConfirmingId] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Recarrega a lista sempre que o modal abre
    useEffect(() => {
        if (!isOpen) return;

        let active = true;

        async function refreshTopics() {
            const storedTopics = await loadTopics();

            if (active) {
                setTopics(storedTopics);
                setConfirmingId(null);
            }
        }

        refreshTopics();

        return () => {
            active = false;
        };
    }, [isOpen]);

    async function deleteTopic(id: string) {
        if (isDeleting) return;

        setIsDeleting(true);

        try {
            const updated = topics.filter((item) => item.id !== id);

            await AsyncStorage.setItem(
                "topics",
                JSON.stringify(updated)
            );

            setTopics(updated);
            setConfirmingId(null);
        } catch (error) {
            console.error("Erro ao excluir tópico:", error);
        } finally {
            setIsDeleting(false);
        }
    }

    function handleEdit(topic: Topic) {
        onEdit(topic);
    }

    return (
        <Modal
            visible={isOpen}
            transparent
            animationType="fade"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View className="flex-1 justify-center items-center bg-black/30 px-3">
                <Pressable
                    className="absolute inset-0"
                    onPress={onClose}
                />

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    className="w-full max-h-[90%]"
                >
                    <View className="flex-col gap-5 p-5 bg-black/75 border border-white/45 rounded-tl-3xl rounded-br-3xl">
                        {/* Cabeçalho */}
                        <View className="flex-row items-center justify-between gap-4">
                            <View className="flex-1">
                                <Text className="font-huninn text-2xl text-white">
                                    Gerenciar tópicos
                                </Text>

                                <Text className="text-sm text-white/70">
                                    {topics.length === 0
                                        ? "Nenhum tópico"
                                        : topics.length === 1
                                          ? "1 tópico"
                                          : `${topics.length} tópicos`}
                                </Text>
                            </View>

                            <Pressable
                                onPress={onClose}
                                accessibilityRole="button"
                                accessibilityLabel="Fechar"
                                className="w-10 h-10 shrink-0 items-center justify-center rounded-full bg-white/30"
                            >
                                <Text className="text-white text-xl">
                                    ×
                                </Text>
                            </Pressable>
                        </View>

                        {/* Lista */}
                        <ScrollView
                            className="flex-1 min-h-40"
                            contentContainerStyle={{
                                flexGrow: 1,
                                paddingRight: 4,
                            }}
                        >
                            {topics.length === 0 ? (
                                <View className="flex-1 items-center justify-center gap-1 py-10">
                                    <Text className="font-huninn text-lg text-white text-center">
                                        Nenhum tópico adicionado
                                    </Text>

                                    <Text className="text-sm text-white/70 text-center">
                                        Feche esta janela e use "Adicionar tópico" para criar o primeiro.
                                    </Text>
                                </View>
                            ) : (
                                <View className="flex-col gap-3">
                                    {topics.map((topic) => {
                                        const confirming =
                                            confirmingId === topic.id;

                                        return (
                                            <View
                                                key={topic.id}
                                                className="flex-col gap-3 bg-white/10 rounded-2xl px-4 py-3"
                                            >
                                                <View className="flex-row items-center gap-3">
                                                    <View className="min-w-0 flex-1">
                                                        <Text
                                                            numberOfLines={1}
                                                            className="font-bold text-white"
                                                        >
                                                            {topic.title}
                                                        </Text>

                                                        {topic.description && (
                                                            <Text
                                                                numberOfLines={1}
                                                                className="text-sm text-white/65"
                                                            >
                                                                {topic.description}
                                                            </Text>
                                                        )}
                                                    </View>

                                                    {!confirming && (
                                                        <>
                                                            <Pressable
                                                                onPress={() => handleEdit(topic)}
                                                                accessibilityRole="button"
                                                                accessibilityLabel={`Editar ${topic.title}`}
                                                                className="w-10 h-10 items-center justify-center rounded-full bg-white/20"
                                                            >
                                                                <Text className="text-white text-lg">
                                                                    ✎
                                                                </Text>
                                                            </Pressable>

                                                            <Pressable
                                                                onPress={() => setConfirmingId(topic.id)}
                                                                accessibilityRole="button"
                                                                accessibilityLabel={`Excluir ${topic.title}`}
                                                                className="w-10 h-10 items-center justify-center rounded-full bg-white/20"
                                                            >
                                                                <Text className="text-white text-lg">
                                                                    ×
                                                                </Text>
                                                            </Pressable>
                                                        </>
                                                    )}
                                                </View>

                                                {confirming && (
                                                    <View className="flex-row flex-wrap items-center justify-between gap-2">
                                                        <Text className="text-sm text-white/80">
                                                            Excluir este tópico?
                                                        </Text>

                                                        <View className="flex-row gap-2">
                                                            <Pressable
                                                                onPress={() => deleteTopic(topic.id)}
                                                                disabled={isDeleting}
                                                                className={`px-4 h-10 items-center justify-center rounded-full bg-white ${
                                                                    isDeleting ? "opacity-40" : ""
                                                                }`}
                                                            >
                                                                <Text className="text-black text-sm font-medium">
                                                                    {isDeleting ? "Excluindo..." : "Excluir"}
                                                                </Text>
                                                            </Pressable>

                                                            <Pressable
                                                                onPress={() => setConfirmingId(null)}
                                                                disabled={isDeleting}
                                                                className="px-4 h-10 items-center justify-center rounded-full border border-white/45"
                                                            >
                                                                <Text className="text-white text-sm">
                                                                    Cancelar
                                                                </Text>
                                                            </Pressable>
                                                        </View>
                                                    </View>
                                                )}
                                            </View>
                                        );
                                    })}
                                </View>
                            )}
                        </ScrollView>

                        {/* Rodapé */}
                        <View className="flex-row justify-end">
                            <Pressable
                                onPress={onClose}
                                className="px-8 py-2.5 rounded-tl-2xl rounded-br-2xl bg-white"
                            >
                                <Text className="font-huninn text-black">
                                    Fechar
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
}
