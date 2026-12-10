import { Image, Text, View } from "react-native";
import type { User } from "../../../types";

interface ProfileHeaderProps {
    user: User;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
    return (
        <View className="relative bg-gradient-dark rounded-3xl p-5 sm:p-8 flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <View className="flex-col items-center gap-2 shrink-0">
                <View className="w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-glass shadow-glow-2 overflow-hidden items-center justify-center border-4 border-white/20">
                    <Image
                        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjUoc41Ng0b_fqyjoNp4zaGomrmWFN3pYLbxrRE1JsSA&s=10" }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                </View>
            </View>

            <View className="w-full min-w-0 flex-col gap-4 sm:gap-6">
                <View className="bg-glass shadow-glow-2 rounded-tl-2xl rounded-br-2xl px-5 py-3 min-w-0">
                    <Text className="text-sm text-white/65">
                        Nome
                    </Text>

                    <Text
                        className="font-huninn text-2xl sm:text-4xl text-white"
                        numberOfLines={1}
                    >
                        {user.display_name}
                    </Text>
                </View>

                <View className="bg-glass shadow-glow-2 rounded-tl-2xl rounded-br-2xl px-5 py-3 min-w-0">
                    <Text className="text-sm text-white/65">
                        E-mail
                    </Text>

                    <Text
                        className="font-huninn text-lg sm:text-3xl text-white"
                        numberOfLines={1}
                    >
                        {user.email}
                    </Text>
                </View>
            </View>
        </View>
    );
}