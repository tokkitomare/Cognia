import { Text, TouchableOpacity, View } from "react-native";

interface CreateGroupProps {
    canCreate: boolean;
    onClick: () => void;
}

export default function CreateGroup({
    canCreate,
    onClick,
}: CreateGroupProps) {
    return (
        <View className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <Text className="text-sm text-white opacity-70">
                {canCreate
                    ? "Tudo pronto para criar."
                    : "Para criar, informe um nome, adicione uma descrição e selecione a foto do seu grupo."}
            </Text>

            <TouchableOpacity
                onPress={onClick}
                disabled={!canCreate}
                activeOpacity={0.8}
                className={`border border-white/45 bg-black/45 shadow-glow-5 px-10 py-3 rounded-tl-2xl rounded-br-2xl items-center ${
                    canCreate ? "opacity-100" : "opacity-40"
                }`}
            >
                <Text className="font-huninn text-lg text-white">
                    Criar grupo
                </Text>
            </TouchableOpacity>
        </View>
    );
}