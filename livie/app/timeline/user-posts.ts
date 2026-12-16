export type TimelineUserPost = {
    id: string;
    text: string;
    image: string;
    artist: string;
    location: string;
    createdAt: number;
};

export const timelineUserPostsKey = "livie:timeline-user-posts";
