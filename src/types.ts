// +----------------------------- POSTS -----------------------------+

export interface Topic {
    id: string;
    title: string;
    description: string;
    postId: string | null;
}

export interface Post {
    id: string;
    ownerId: string;
    title: string;
    date: Date;
    topics: Topic[];
    likes: number;
    views: number;
    comments: string[];
    groupId: string | null;
}

// +----------------------------- GROUPS -----------------------------+

export interface Group {
    id: string;
    ownerId: string;
    name: string;
    description: string;
    photo: string;
    members: string[];
    mural: string[];
    rules: string[];
    statistics: string[];
    posts: string[];
}

// +----------------------------- USER -----------------------------+

export interface UserConfig {
    account: {
        publicProfile: boolean,
        publicEmail: boolean,
        publicTabSection: boolean,
    },
    notifications: {
        enabledNotifications: boolean,
        receiveAllNotifications: boolean,
        groupsPostsNotifications: boolean,
        commentsNotifications: boolean,
        likesNotifications: boolean,
    },
    gui: {
        // theme: string,
        optimizedMode: boolean,
        animations: boolean,
        glow: boolean,
    }
}

export interface User {
    photoUrl: string | undefined;
    id: string;
    firebaseUid: string;
    displayName: string;
    email: string;
    groups: string[];
    posts: string[];
    savedPosts: string[];
    configuration: UserConfig;
}

export interface GoogleSession {
    uid: string;
    displayName: string | null;
    email: string | null;
    photoUrl: string | null;
    firebaseIdToken: string;
}