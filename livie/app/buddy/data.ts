export type BuddyListing = {
    id: string;
    event: string;
    date: string;
    time: string;
    venue: string;
    description: string;
    condition: string;
    username: string;
    age: number;
    profile: string;
    avatar: string;
    owner?: boolean;
};

export const buddyListings: BuddyListing[] = [
    { id: "1", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "ユーザー名", age: 20, profile: "よろしくお願いします！", avatar: "👩🏻‍🎤" },
    { id: "2", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "mika", age: 17, profile: "初参戦です！仲良くしてください", avatar: "🎤" },
    { id: "3", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "rere", age: 19, profile: "一緒に楽しみましょう！", avatar: "🌟" },
    { id: "4", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "sora", age: 22, profile: "よろしくお願いします！", avatar: "🎶" },
    { id: "5", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "yuna", age: 16, profile: "同世代の方ぜひ！", avatar: "💜" },
    { id: "6", event: "aespaLIVE 大阪公演", date: "2026年8月22日", time: "16:00~開演", venue: "京セラドーム", description: "一緒に楽しく楽しめる方募集します！\nよろしくお願いします！", condition: "認証済みの方", username: "hana", age: 18, profile: "ライブ友達募集中です", avatar: "🩷" },
];

export const buddyLikesKey = "livie:buddy-likes";
export const buddyApplicationsKey = "livie:buddy-applications";
export const buddyCustomListingsKey = "livie:buddy-custom-listings";
