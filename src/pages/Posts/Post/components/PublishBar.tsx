import { View, Text, Pressable } from "react-native";

interface PublishBarProps {
    isReady: boolean;
    canSubmit: boolean;
    isPosting: boolean;
    error: string | null;
    onPublish: () => void;
    groupId: boolean;
}

export default function PublishBar({
    isReady,
    canSubmit,
    isPosting,
    error,
    onPublish,
    groupId,
}: PublishBarProps) {
    return (
        <View className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <View className="flex-1">
                <Text className="text-sm opacity-70">
                    {isReady
                        ? "Tudo pronto para publicar."
                        : "Para postar, informe um título e adicione ao menos um tópico."}
                </Text>

                {groupId && (
                    <Text className="text-sm opacity-70">
                        Esta postagem pertencerá a um grupo.
                    </Text>
                )}

                {error && (
                    <Text className="text-sm text-red-600 mt-2">
                        {error}
                    </Text>
                )}
            </View>

            <Pressable
                onPress={onPublish}
                disabled={!canSubmit}
                className={`active:bg-light/5 border border-light rounded-4xl font-huninn text-lg px-10 py-3 items-center justify-center ${
                    !canSubmit ? "opacity-40" : ""
                }`}
            >
                <Text className="text-light font-huninn text-lg">
                    {isPosting ? "Publicando..." : "Postar"}
                </Text>
            </Pressable>
        </View>
    );
}