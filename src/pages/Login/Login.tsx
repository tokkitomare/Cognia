import { Eye, EyeOff, ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";

export default function Login() {
    const [step, setStep] = useState<"email" | "login" | "register">("email");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    async function checkEmail() {
        if (!email.trim()) return;

        const exists = email === "jvfs16@discente.ifpe.edu.br";

        setStep(exists ? "login" : "register");
    }

    return (
        <View className="main-class justify-center items-center">
            <View className="dark-background bg-dark rounded-2xl px-3 py-8 w-9/10 h-fit flex items-center">
                <View className="w-full flex-row items-center justify-center mb-10 relative">
                    {step !== "email" && (
                        <Pressable
                            className="absolute left-0 flex-row gap-2 items-center"
                            onPress={() => setStep("email")}
                        >
                            <ArrowLeft size={12} color="#ffe1be" />
                            <Text className="text-sm text-light">Voltar</Text>
                        </Pressable>
                    )}

                    <Text className="text-light text-4xl font-huninn">
                        {step === "register" ? "Registrar" : "Entrar"}
                    </Text>
                </View>

                {step === "email" && (
                    <View className="items-center">
                        <View className="w-full px-2 mb-5">
                            <Text className="text-light px-2 text-xl font-huninn">E-mail</Text>

                            <View className="w-full flex-row items-center px-5 rounded-4xl bg-light">
                                <TextInput
                                    className="flex-1 py-3"
                                    placeholder="E-mail discente"
                                    placeholderTextColor={"#222222"}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    value={email}
                                    onChangeText={setEmail}
                                />
                            </View>
                        </View>

                        <Pressable
                            className="rounded-4xl bg-gradient-dark border border-light px-10 py-4 items-center justify-center w-2/3"
                            onPress={checkEmail}
                        >
                            <Text className="font-huninn text-light">Continuar</Text>
                        </Pressable>
                    </View>
                )}

                {step === "register" && (
                    <View className="items-center">
                        <View className="w-full px-2">
                            <Text className="text-light px-2 text-xl">Senha</Text>

                            <View className="w-full flex-row items-center px-5 mb-5 rounded-4xl bg-light">
                                <TextInput
                                    className="flex-1 py-3"
                                    placeholder="Senha"
                                    placeholderTextColor="#222222"
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    value={password}
                                    onChangeText={setPassword}
                                />

                                <Pressable onPress={() => setShowPassword(!showPassword)}>
                                    {showPassword ? (
                                        <EyeOff color="#222222" size={22} />
                                    ) : (
                                        <Eye color="#222222" size={22} />
                                    )}
                                </Pressable>
                            </View>
                        </View>

                        <View className="w-full px-2 mb-5">
                            <Text className="text-light px-2 text-xl">Confirmar senha</Text>

                            <View className="w-full flex-row items-center px-5 rounded-4xl bg-light">
                                <TextInput
                                    className="flex-1 py-3"
                                    placeholder="Confirme sua senha"
                                    placeholderTextColor="#222222"
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />

                                <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    {showConfirmPassword ? (
                                        <EyeOff color="#222222" size={22} />
                                    ) : (
                                        <Eye color="#222222" size={22} />
                                    )}
                                </Pressable>
                            </View>
                        </View>

                        <Pressable
                            className="rounded-4xl bg-gradient-dark border border-light px-10 py-4 items-center justify-center w-2/3"
                            onPress={() => { }}
                        >
                            <Text className="font-huninn text-light">Criar conta</Text>
                        </Pressable>
                    </View>
                )}


                {step === "login" && (
                    <View className="items-center">
                        <View className="w-full px-2">
                            <Text className="text-light px-2 text-xl">Senha</Text>

                            <View className="w-full flex-row items-center px-5 mb-5 rounded-4xl bg-light">
                                <TextInput
                                    className="flex-1 py-3"
                                    placeholder="Senha"
                                    placeholderTextColor="#222222"
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    value={password}
                                    onChangeText={setPassword}
                                />

                                <Pressable onPress={() => setShowPassword(!showPassword)}>
                                    {showPassword ? (
                                        <EyeOff color="#222222" size={22} />
                                    ) : (
                                        <Eye color="#222222" size={22} />
                                    )}
                                </Pressable>
                            </View>
                        </View>

                        <Pressable
                            className="rounded-4xl bg-gradient-dark border border-light px-10 py-4 items-center justify-center w-2/3"
                            onPress={() => { }}
                        >
                            <Text className="font-huninn text-light">Entrar</Text>
                        </Pressable>
                    </View>
                )}
            </View>
        </View>
    );
}