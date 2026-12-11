import { View, Text, TextInput } from "react-native";

interface PostTitleFieldProps {
    value: string;
    onChange: (value: string) => void;
}

const MAX_TITLE_LENGTH = 50;

export default function PostTitleField({
    value,
    onChange,
}: PostTitleFieldProps) {
    return (
        <View className="flex flex-col gap-2">
            <View className="flex-row items-baseline justify-between">
                <Text className=" text-light text-sm font-medium opacity-70">
                    Título do post
                </Text>

                <Text className="text-light text-sm font-medium opacity-70">
                    {value.length}/{MAX_TITLE_LENGTH}
                </Text>
            </View>

            <TextInput
                value={value}
                onChangeText={onChange}
                placeholder="Dê um título ao seu post"
                placeholderTextColor="rgba(255, 225, 190, 0.49)"
                maxLength={MAX_TITLE_LENGTH}
                autoCorrect={false}
                className="text-light w-full rounded-tl-2xl rounded-br-2xl border-b-2 border-light px-5 py-4 font-huninn text-2xl sm:text-3xl leading-tight"
            />
        </View>
    );
}