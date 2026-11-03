import { useState } from "react";
import type { Options } from "../types";

export function useNotificationsOptions() {
    const [enableNotifications, setEnableNotifications] = useState(true);
    const [receiveAllNotifications, setReceiveAllNotifications] = useState(false);
    const [groupsPost, setGroupsPost] = useState(true);
    const [newComment, setNewComment] = useState(true);
    const [aLotOfLikes, setALotOfLikes] = useState(false);

    function resetOptions() {
        setEnableNotifications(true);
        setReceiveAllNotifications(false);
        setGroupsPost(true);
        setNewComment(true);
        setALotOfLikes(false);
    }

    const options: Options[] = [
        {
            text: "Ativar notificações",
            action() {
                if (enableNotifications) {
                    setEnableNotifications(false);
                    setReceiveAllNotifications(false);
                    setGroupsPost(false);
                    setNewComment(false);
                    setALotOfLikes(false);
                    return;
                }

                setEnableNotifications(true);
            },
            data: enableNotifications
        },
        {
            text: "Receber todas as notificações",
            action() {
                if (!enableNotifications) return;

                if (!receiveAllNotifications) {
                    setReceiveAllNotifications(true);
                    setGroupsPost(true);
                    setNewComment(true);
                    setALotOfLikes(true);
                    return;
                }

                setReceiveAllNotifications(false);
            },
            data: receiveAllNotifications
        },
        {
            text: "Ser notificado quando aparecer uma nova postagem em grupos que você está",
            action() {
                if (!enableNotifications) return;
                setGroupsPost(!groupsPost);
            },
            data: groupsPost
        },
        {
            text: "Ser notificado quando alguém comentar em sua postagem",
            action() {
                if (!enableNotifications) return;
                setNewComment(!newComment);
            },
            data: newComment
        },
        {
            text: "Ser notificado toda vez que sua postagem receber muitas curtidas",
            action() {
                if (!enableNotifications) return;
                setALotOfLikes(!aLotOfLikes)
            },
            data: aLotOfLikes
        },
    ];

    return { options, resetOptions };
}