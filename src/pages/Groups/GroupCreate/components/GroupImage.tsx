import { useState } from "react";
import {
    Image,
    Modal,
    Pressable,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { getImages } from "../utils/getImages";

interface Props {
    selectedImage: number | null;
    setSelectedImage: (v: number) => void;
}

export default function GroupImage({
    selectedImage,
    setSelectedImage,
}: Props) {
    const [modal, setModal] = useState(false);

    const images = getImages();

    return (
        <View className="flex flex-col gap-3 lg:flex-1">
            <Text className="text-sm font-medium text-black">
                Imagem do grupo
            </Text>

            <Modal
                visible={modal}
                transparent
                animationType="fade"
                onRequestClose={() => setModal(false)}
            >
                <Pressable
                    className="flex-1 bg-black/40 justify-center items-center"
                    onPress={() => setModal(false)}
                >
                    <Pressable
                        onPress={(event) => event.stopPropagation()}
                        className="bg-glass rounded-2xl p-5"
                    >
                        <ScrollView>
                            <View className="flex-row flex-wrap gap-3">
                                {images.map((img, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => {
                                            setSelectedImage(index);
                                            setModal(false);
                                        }}
                                    >
                                        <Image
                                            source={require(img)}
                                            className="w-20 h-20 rounded-xl"
                                            resizeMode="cover"
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </ScrollView>
                    </Pressable>
                </Pressable>
            </Modal>

            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setModal(!modal)}
                className="flex-col items-center justify-center gap-1 w-full aspect-[3/2] rounded-2xl shadow-lg bg-black/5 border-2 border-black px-5 py-4"
            >
                {selectedImage ? (
                    <Image
                        source={selectedImage}
                        className="w-full h-full rounded-2xl"
                        resizeMode="cover"
                    />
                ) : (
                    <Text className="text-4xl font-light leading-none text-neutral-700">
                        {modal ? "−" : "+"}
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
}