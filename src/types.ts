// +----------------------------- USER -----------------------------+

export interface User {
    id: string,
	email: string,
	password: string,
	display_name: string,
	groups: string[],
	posts: string[],
	bookmarks: string[],
    likes: string[],
	created_at: Date,
	updated_at: Date
}

// +----------------------------- COMMENTS -----------------------------+

export interface Comments {
    id: number,
    owner_id: string,
    post_id: string,
    content: string,
    created_at: Date,
    updated_at: Date,
    deleted_at: Date | null
}

// +----------------------------- POSTS -----------------------------+

export interface Topic {
    id: string,
    title: string,
    description: string,
    post_id: string | null,
    created_at: Date,
    updated_at: Date
}

export interface Post {
    id: string,
    owner_id: string,
    title: string,
    topics: Topic[],
    likes: number,
    views: number,
    comments: Comments[],
    group_id: string | null,
    created_at: Date,
    updated_at: Date,
    deleted_at: Date | null
}

// +----------------------------- GROUPS -----------------------------+

export interface Group {
    id: string,
    owner_id: string,
    name: string,
    short_description: string,  // About the group
    long_description: string,   // Rules and etc
    picture: string,
    members: string[],
    mural: string[],
    posts: string[],
    created_at: Date,
    updated_at: Date
}