import { View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";

import { formatPostDate } from "../utils/dateFormatter";
import type { PostHeaderProps } from "../interfaces";

export default function PostHeader({
    user,
    title,
    date,
}: PostHeaderProps) {
    const router = useRouter();

    return (
        <View className="mb-6 gap-4">
            <View className="flex-row items-center gap-3">
                <View className="flex-1 flex-row items-center gap-3">
                    {/* <Pressable
                        // onPress={() =>
                        //     router.push({
                        //         pathname: "/profile/[id]",
                        //         params: { id: user.id },
                        //     })
                        // }
                        onPress={() => }
                        className="size-10 overflow-hidden rounded-full bg-glass shadow-glow-2 items-center justify-center"
                    >
                        {user.photoUrl ? (
                            <Image
                                key={user.photoUrl}
                                source={{ uri: user.photoUrl }}
                                className="h-full w-full"
                                resizeMode="cover"
                                onLoad={() =>
                                    console.log(
                                        "Foto carregada:",
                                        user.photoUrl
                                    )
                                }
                                onError={() =>
                                    console.error(
                                        "Falha ao carregar foto:",
                                        user.photoUrl
                                    )
                                }
                            />
                        ) : (
                            <Text className="text-white font-semibold">
                                {user.displayName?.charAt(0)?.toUpperCase()}
                            </Text>
                        )}
                    </Pressable> */}

                    <View className="flex-1">
                        <Text className="font-semibold leading-tight">
                            {user.display_name}
                        </Text>

                        <Text className="text-sm opacity-70">
                            {formatPostDate(date)}
                        </Text>
                    </View>
                </View>
            </View>

            <Text className="font-huninn font-extrabold text-3xl leading-tight text-shadow-[0_0_8px]">
                {title}
            </Text>
        </View>
    );
}