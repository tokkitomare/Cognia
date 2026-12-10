import { useEffect, useState } from "react";
import type { User} from "../../../../types";
import { api } from "../../../../lib/api";

export function useFetchUser(
    user: User | null,
) {
    const [dbUser, setDbUser] = useState<User | null>(null);

    useEffect(() => {
        api.get("/users", {
            params: {
                id: user?.id,
            },
        })
            .then(({data}) => setDbUser(data[0] ?? null))
            .catch((e) => console.error(e));
    }, [user]);

    return dbUser;
}