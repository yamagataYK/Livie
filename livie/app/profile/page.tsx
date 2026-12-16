
import styles from "./Profile.module.css";
import Nav from "../components/BottomNavigation";

const user = {
    name: "れん",
    image: "/images/g-dragon-icon.png",
    posts: 3,
    followers: 5,
    following: 5,
    bio: "G-DRAGONが大好き！",
    introduction: "同じ推しの人と仲良くなりたいです！",
};

const posts = [
    {
        id: 1,
        image: "/images/g-dragon-post.png",
        text: "今日のイベント最高だった！\n〇〇めっちゃ近かった♡",
        likes: 120,
        comments: 5,
    },
];

export default function Profile() {
    return (
        <main className={styles.page}>
            <h1 className={styles.title}>profile</h1>
            <section className={styles.profileArea}>
                <div className={styles.profileTop}>
                    <img
                        src={user.image}
                        alt="プロフィール画像"
                        className={styles.profileImage}/>
                    <div className={styles.profileInfo}>
                        <h2 className={styles.userName}>
                            {user.name}
                        </h2>
                        <div className={styles.stats}>
                            <div>
                                <p>{user.posts}</p>
                                <p>投稿</p>
                            </div>
                            <div>
                                <p>{user.followers}人</p>
                                <p>フォロワー</p>
                            </div>
                            <div>
                                <p>{user.following}人</p>
                                <p>フォロー中</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.bio}>
                    <p>{user.bio}</p>
                    <p>{user.introduction}</p>
                </div>
                <button
                    type="button"
                    className={styles.editButton}>
                    プロフィール編集
                </button>
                <div className={styles.favoriteList}>
                    <img
                        src="/images/g-dragon-like.png"
                        alt="推しの写真"
                        className={styles.favoriteImage}/>
                    <button
                        type="button"
                        className={styles.addButton}
                        aria-label="推しの写真を追加">
                        <span>＋</span>
                    </button>
                    <button
                        type="button"
                        className={styles.addButton}
                        aria-label="推しの写真を追加">
                        <span>＋</span>
                    </button>
                </div>
            </section>
            <section className={styles.postList}>
                {posts.map((post) => (
                    <article
                        className={styles.post}
                        key={post.id}>
                        <div className={styles.postHeader}>
                            <img
                                src={user.image}
                                alt=""
                                className={styles.postIcon}/>
                            <div>
                                <p className={styles.postName}>
                                    {user.name}
                                </p>
                                <p className={styles.postEvent}>
                                    最近〇〇イベントに参加していました
                                </p>
                            </div>
                        </div>
                        <img
                            src={post.image}
                            alt="投稿画像"
                            className={styles.postImage}/>
                        <p className={styles.postText}>
                            {post.text}
                        </p>
                        <div className={styles.actions}>
                            <div className={styles.action}>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    aria-hidden="true">
                                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                                </svg>
                                <span>{post.likes}</span>
                            </div>
                            <div className={styles.action}>
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    aria-hidden="true">
                                    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                                </svg>
                                <span>{post.comments}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </section>
            <Nav />
        </main>
    );
}
