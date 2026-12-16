"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Timeline.module.css";
import Nav from "../components/BottomNavigation";
import { TimelineUserPost, timelineUserPostsKey } from "./user-posts";

type FeedTab = "フォロー" | "トップ" | "話題";
type TimelineComment = { id: string; username: string; text: string };
type CommentMap = Record<string, TimelineComment[]>;
const commentStorageKey = "livie:timeline-comments";

const feedContent: Record<FeedTab, { name: string; caption: string; text: string; likes: number; comments: number; avatar: string; image: string }[]> = {
    "フォロー": [
        { name: "ユーザー名", caption: "最近〇〇イベントに参加していました", text: "今日のイベント最高だった！\n〇〇めっちゃ可愛かった♡", likes: 120, comments: 5, avatar: "👩🏻‍🎤", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=85" },
        { name: "mika", caption: "ライブの余韻がすごい…！", text: "みんなのおすすめ曲も教えてください🎧", likes: 86, comments: 12, avatar: "🧑🏻‍🎤", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85" },
    ],
    "トップ": [
        { name: "ユーザー名", caption: "最近〇〇イベントに参加していました", text: "今日のイベント最高だった！\n〇〇めっちゃ可愛かった♡", likes: 120, comments: 5, avatar: "👩🏻‍🎤", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=85" },
        { name: "live_days", caption: "みんなに見てほしいステージ", text: "この瞬間の一体感、忘れられない！✨", likes: 98, comments: 8, avatar: "🎤", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85" },
    ],
    "話題": [
        { name: "音楽好き", caption: "#今日のライブ が話題です", text: "最高のステージをありがとう！また会いたい🌟", likes: 204, comments: 21, avatar: "🎶", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85" },
        { name: "ユーザー名", caption: "最近〇〇イベントに参加していました", text: "今日のイベント最高だった！\n〇〇めっちゃ可愛かった♡", likes: 120, comments: 5, avatar: "👩🏻‍🎤", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=85" },
    ],
};

const voteGroups = ["推しメンバー投票", "人気曲投票"];

const memberNames = ["name", "name", "name", "name"];
const memberAvatars = ["👩🏻‍🎤", "👩🏼‍🎤", "👩🏽‍🎤", "👩🏼"];
const memberVoteKey = "livie:favorite-member-vote";
const songChoices = ["🌿", "🍀", "🌱", "🌷"];
const songNames = ["Blue Moon", "Starlight", "Summer", "My Wish"];
const songVoteKey = "livie:popular-song-vote";

export default function Timeline() {
    const [activeTab, setActiveTab] = useState<FeedTab>("トップ");
    const [liked, setLiked] = useState<number[]>([]);
    const [memberVote, setMemberVote] = useState<number | null>(null);
    const [songVote, setSongVote] = useState<number | null>(null);
    const [userPosts, setUserPosts] = useState<TimelineUserPost[]>([]);
    const [commentsByPost, setCommentsByPost] = useState<CommentMap>({});
    const [activeCommentPost, setActiveCommentPost] = useState<{ id: string; name: string } | null>(null);
    const [commentDraft, setCommentDraft] = useState("");
    const [activeMenuPost, setActiveMenuPost] = useState<string | null>(null);

    useEffect(() => {
        const savedVote = window.localStorage.getItem(memberVoteKey);
        if (savedVote !== null) setMemberVote(Number(savedVote));
        const savedSongVote = window.localStorage.getItem(songVoteKey);
        if (savedSongVote !== null) setSongVote(Number(savedSongVote));
        try {
            const savedPosts: unknown = JSON.parse(window.localStorage.getItem(timelineUserPostsKey) ?? "[]");
            if (Array.isArray(savedPosts)) setUserPosts(savedPosts.filter((post): post is TimelineUserPost => post && typeof post.id === "string" && typeof post.image === "string"));
        } catch {
            setUserPosts([]);
        }
        try {
            const savedComments: unknown = JSON.parse(window.localStorage.getItem(commentStorageKey) ?? "{}");
            if (savedComments && typeof savedComments === "object" && !Array.isArray(savedComments)) setCommentsByPost(savedComments as CommentMap);
        } catch {
            setCommentsByPost({});
        }
    }, []);

    function addComment() {
        const text = commentDraft.trim();
        if (!activeCommentPost || !text) return;
        const nextComments = {
            ...commentsByPost,
            [activeCommentPost.id]: [...(commentsByPost[activeCommentPost.id] ?? []), { id: `${Date.now()}`, username: "ユーザー名", text }],
        };
        setCommentsByPost(nextComments);
        window.localStorage.setItem(commentStorageKey, JSON.stringify(nextComments));
        setCommentDraft("");
    }

    function deleteUserPost(postId: string) {
        const remainingPosts = userPosts.filter((post) => post.id !== postId);
        setUserPosts(remainingPosts);
        window.localStorage.setItem(timelineUserPostsKey, JSON.stringify(remainingPosts));

        const nextComments = { ...commentsByPost };
        delete nextComments[postId];
        setCommentsByPost(nextComments);
        window.localStorage.setItem(commentStorageKey, JSON.stringify(nextComments));
        setActiveMenuPost(null);
    }

    const currentPosts = activeTab === "トップ" ? [
        ...userPosts.map((post) => ({ name: "ユーザー名", caption: [post.artist, post.location].filter(Boolean).join("・") || "投稿したばかり", text: post.text, likes: 0, comments: 0, avatar: "👤", image: post.image, userPostId: post.id })),
        ...feedContent[activeTab],
    ] : feedContent[activeTab];

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <h1 className={styles.title}>timeline</h1>
            </header>
            <div className={styles.tabs} role="tablist" aria-label="タイムライン">
                {(["フォロー", "トップ", "話題"] as FeedTab[]).map((tab) => (
                    <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`} onClick={() => setActiveTab(tab)}>
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === "トップ" && <section className={styles.polls} aria-label="投票">
                {voteGroups.map((title) => (
                    <div className={styles.pollCard} key={title}>
                        <h2>{title}</h2>
                        <div className={styles.pollBottom}>
                            <div className={styles.members}>
                                {title === "推しメンバー投票" ? memberAvatars.map((member, index) =>
                                    <div className={styles.member} key={index}>
                                        <span className={styles.memberAvatar}>{member}{memberVote === index && <span className={styles.loveBadge}>❤️</span>}</span>
                                        <small>{memberNames[index]}</small></div>) : songChoices.map((song, index) => <div className={styles.member} key={song}>
                                            <span className={styles.memberAvatar}>{song}{songVote === index && <span className={styles.loveBadge}>❤️</span>}</span><small>{songNames[index]}</small></div>)}
                            </div>
                            {title === "推しメンバー投票" ? <Link href="/timeline/vote" className={styles.voteButton}>{memberVote === null ? "投票する" : "投票済み"}</Link> : <Link href="/timeline/song-vote" className={styles.voteButton}>{songVote === null ? "投票する" : "投票済み"}</Link>}
                        </div>
                    </div>
                ))}
            </section>}

            <section className={styles.feed} aria-label={`${activeTab}の投稿`}>
                {currentPosts.map((post, index) => {
                    const likeKey = ("userPostId" in post ? 1000 : Object.keys(feedContent).indexOf(activeTab) * 10) + index;
                    const commentPostId = "userPostId" in post ? post.userPostId : `seed-${post.name}-${post.text}`;
                    const savedComments = commentsByPost[commentPostId] ?? [];
                    const isLiked = liked.includes(likeKey);
                    return <article className={styles.post} key={`${activeTab}-${post.name}-${index}`}>
                        <div className={styles.userRow}>
                            <span className={styles.userAvatar}>{post.avatar}</span>
                            <div className={styles.userInfo}><strong>{post.name}</strong><small>{post.caption}</small></div>
                            {"userPostId" in post && <div className={styles.moreWrap}>
                                <button type="button" className={styles.more} aria-label="投稿メニュー" aria-expanded={activeMenuPost === post.userPostId} onClick={() => setActiveMenuPost((current) => current === post.userPostId ? null : post.userPostId)}>•••</button>
                                {activeMenuPost === post.userPostId && <div className={styles.postMenu}><button type="button" onClick={() => deleteUserPost(post.userPostId)}>投稿を削除</button></div>}
                            </div>}
                        </div>
                        <img className={styles.postImage} src={post.image} alt="ライブイベントの様子" />
                        <p className={styles.postText}>{post.text}</p>
                        <div className={styles.postActions}>
                            <button type="button" className={isLiked ? styles.liked : ""} onClick={() => setLiked((current) => isLiked ? current.filter((item) => item !== likeKey) : [...current, likeKey])} aria-label="いいね">{isLiked ? "♥" : "♡"}<span>{post.likes + (isLiked ? 1 : 0)}</span></button>
                            <button type="button" aria-label="コメントを表示" onClick={() => { setActiveCommentPost({ id: commentPostId, name: post.name }); setCommentDraft(""); }}>◯<span>{post.comments + savedComments.length}</span></button>
                        </div>
                    </article>;
                })}
            </section>
            <Link href="/timeline/new" className={styles.createButton} aria-label="投稿を作成">＋</Link>
            <Nav />
            {activeCommentPost && <div className={styles.commentOverlay} role="presentation" onClick={() => setActiveCommentPost(null)}>
                <section className={styles.commentSheet} role="dialog" aria-modal="true" aria-labelledby="comment-title" onClick={(event) => event.stopPropagation()}>
                    <header className={styles.commentHeader}>
                        <h2 id="comment-title">コメント</h2>
                        <button type="button" onClick={() => setActiveCommentPost(null)} aria-label="コメントを閉じる">×</button>
                    </header>
                    <p className={styles.commentPostName}>{activeCommentPost.name} の投稿</p>
                    <div className={styles.commentList}>
                        {commentsByPost[activeCommentPost.id]?.length ? commentsByPost[activeCommentPost.id].map((comment) => <article className={styles.commentItem} key={comment.id}>
                            <span className={styles.commentAvatar}>👤</span>
                            <div><strong>{comment.username}</strong><p>{comment.text}</p></div>
                        </article>) : <p className={styles.noComments}>コメントはまだありません。最初のコメントを書いてみましょう。</p>}
                    </div>
                    <form className={styles.commentForm} onSubmit={(event) => { event.preventDefault(); addComment(); }}>
                        <input value={commentDraft} onChange={(event) => setCommentDraft(event.target.value)} placeholder="コメントを入力..." aria-label="コメントを入力" />
                        <button type="submit" disabled={!commentDraft.trim()}>送信</button>
                    </form>
                </section>
            </div>}
        </main>
    );
}
