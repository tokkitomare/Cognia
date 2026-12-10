import { Text, TextInput, View } from "react-native";

interface GroupDescriptionProps {
    newGroupDesc: string;
    onChange: (value: string) => void;
}

export default function GroupDescription({
    newGroupDesc,
    onChange,
}: GroupDescriptionProps) {
    return (
        <View className="flex flex-col gap-2 lg:w-7/10 min-h-56 lg:min-h-0">
            <View className="flex-row items-baseline justify-between">
                <Text className="text-sm font-medium text-black">
                    Nova descrição
                </Text>

                <Text className="text-xs text-black/60 tabular-nums">
                    {newGroupDesc.length}/256
                </Text>
            </View>

            <TextInput
                value={newGroupDesc}
                onChangeText={onChange}
                maxLength={256}
                placeholder="Deixe em branco para continuar com a atual"
                placeholderTextColor="rgba(0, 0, 0, 0.4)"
                multiline
                textAlignVertical="top"
                className="w-full h-full bg-black/5 rounded-tl-2xl rounded-br-2xl border-t-2 border-black px-5 py-4 font-huninn leading-tight text-black"
            />
        </View>
    );
}