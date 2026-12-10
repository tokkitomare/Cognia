import { Text, TextInput, View } from "react-native";

interface GroupNameProps {
    newGroupName: string;
    onChange: (value: string) => void;
}

export default function GroupName({
    newGroupName,
    onChange,
}: GroupNameProps) {
    return (
        <View className="flex-col lg:flex-row gap-6 flex-1 min-h-0">
            <View className="flex-row items-baseline justify-between">
                <Text className="text-sm font-medium opacity-70 text-black">
                    Novo nome do grupo
                </Text>

                <Text className="text-xs text-black/60 tabular-nums">
                    {newGroupName.length}/32
                </Text>
            </View>

            <TextInput
                value={newGroupName}
                onChangeText={onChange}
                placeholder="Deixe em branco para continuar com o atual"
                placeholderTextColor="rgba(0, 0, 0, 0.4)"
                autoCorrect={false}
                autoCapitalize="sentences"
                maxLength={32}
                className="w-full bg-black/5 rounded-tl-2xl rounded-br-2xl border-b-2 border-black px-5 py-4 font-huninn text-2xl leading-tight text-black"
            />
        </View>
    );
}