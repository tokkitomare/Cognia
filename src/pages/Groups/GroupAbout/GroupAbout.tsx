import { useState } from "react";
import {
    View,
    ScrollView,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { useAuth } from "../../../contexts/AuthContext";
import { useGetGroup } from "./hooks/useGetGroup";
import { useSetMember } from "./hooks/useSetMember";

import { TABS, type TabId } from "./constants";
import { toItems } from "./utils/toItems";
import { handleJoinOrLeaveService } from "./services/handleJoinOrLeaveService";

import GroupAboutHeader from "./components/GroupAboutHeader";
import Tabs from "./components/Tabs";
import TabSection from "./components/TabSection";
import SideBar from "./components/SideBar";

export default function GroupAbout() {
    const { user } = useAuth();

    const { id } = useLocalSearchParams<{ id: string }>();

    const router = useRouter();

    const [active, setActive] = useState<TabId>("mural");

    const groupInfo = useGetGroup(id);
    const member = useSetMember(id, user);

    if (!groupInfo) return null;

    const current = TABS.find((t) => t.id === active)!;

    const itemsByTab: Record<TabId, string[]> = {
        mural: toItems(groupInfo.mural),
        long_description: toItems(groupInfo.long_description),
    };

    const items = itemsByTab[current.id];

    const memberCount = groupInfo.members?.length ?? 0;

    const canViewJoinButton =
        !user || groupInfo.owner_id !== user?.id;

    const handleJoinOrLeave = () =>
        handleJoinOrLeaveService(
            user,
            groupInfo,
            member,
            id,
        );

    return (
        <ScrollView className="flex-1 bg-white">
            <View className="w-full min-h-full p-3 sm:p-5">

                <View className="w-full bg-gradient-light rounded-tl-[32px] rounded-br-[32px] p-3 sm:p-6 flex-col gap-4 sm:gap-5">

                    <GroupAboutHeader
                        group={groupInfo}
                        handleJoinOrLeave={handleJoinOrLeave}
                        canViewJoinButton={canViewJoinButton}
                        isMember={member}
                        memberCount={memberCount}
                        sendTo={`/group/${id}`}
                    />

                    <View className="flex-col gap-4 sm:gap-5">

                        <View className="flex-col gap-4 sm:gap-5 min-w-0">

                            <Tabs
                                itemsByTab={itemsByTab}
                                activeTab={active}
                                setActive={setActive}
                            />

                            <TabSection
                                items={items}
                                current={current}
                            />

                        </View>

                        <SideBar
                            group={groupInfo}
                            handleJoinOrLeave={handleJoinOrLeave}
                            canViewJoinButton={canViewJoinButton}
                            isMember={member}
                            itemsByTab={itemsByTab}
                            memberCount={memberCount}
                        />

                    </View>

                </View>
            </View>
        </ScrollView>
    );
}