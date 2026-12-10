import { Text, TouchableOpacity, View } from "react-native";

interface EditGroupProps {
    canEdit: boolean;
    onClick: () => void;
}

export default function EditGroup({
    canEdit,
    onClick,
}: EditGroupProps) {
    return (
        <View className="flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <Text className="text-sm opacity-70 text-black">
                {canEdit
                    ? "Tudo pronto para alterar."
                    : "Para alterar, altere o nome, altere a descrição ou edite a foto do seu grupo."}
            </Text>

            <TouchableOpacity
                onPress={onClick}
                disabled={!canEdit}
                activeOpacity={0.8}
                className={`border border-white/45 bg-black/45 shadow-glow-5 px-10 py-3 rounded-tl-2xl rounded-br-2xl items-center ${
                    canEdit ? "opacity-100" : "opacity-40"
                }`}
            >
                <Text className="font-huninn text-lg text-white">
                    Alterar grupo
                </Text>
            </TouchableOpacity>
        </View>
    );
}