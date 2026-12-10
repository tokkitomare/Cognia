import { useEffect, useState } from "react";
import type { User } from "../../../../types";


export function useSetMember(
    id: string | undefined, 
    user: User | null,
) {
    const [member, setMember] = useState(false);

    useEffect(() => {
        if (!user) {
            setMember(false);
            return;
        }
        setMember(!!user?.groups.find(group => group === id));
    }, [id, user]);

    return member;
}