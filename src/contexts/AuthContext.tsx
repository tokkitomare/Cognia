import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "@/lib/api";
import { User } from "@/types";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

const STORAGE_KEY = "@app:user";

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function restoreSession() {
            try {
                const storedUser = await AsyncStorage.getItem(STORAGE_KEY);

                if (storedUser) {
                    const parsedUser = JSON.parse(storedUser) as User;

                    parsedUser.created_at = new Date(parsedUser.created_at);
                    parsedUser.updated_at = new Date(parsedUser.updated_at);

                    setUser(parsedUser);
                }
            } catch (error) {
                console.error("Erro ao recuperar sessão:", error);
            } finally {
                setLoading(false);
            }
        }

        restoreSession();
    }, []);

    async function login(email: string, password: string) {
        const response = await api.get<User[]>("/users", {
            params: { email },
        });

        const foundUser = response.data.find(
            (item) => item.password === password
        );

        if (!foundUser) {
            throw new Error("Email ou senha incorretos");
        }

        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(foundUser)
        );

        setUser(foundUser);
    }

    async function logout() {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser usado dentro de AuthProvider"
        );
    }

    return context;
}
