
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./Chat.module.css";


const initialMessages = [
    {
        id: 1,
        text: "フォローありがとうございます！",
        isMine: false,
    },
    {
        id: 2,
        text: "こちらこそありがとうございます！",
        isMine: true,
    },
    {
        id: 3,
        text: "次のライブ行きますか？",
        isMine: false,
    },
    {
        id: 4,
        text: "行く予定です！",
        isMine: true,
    },
];

export default function ChatPage() {
    const params = useParams<{ id: string }>();
    const userImage =
        params.id === "1"
            ? "/images/user01.jpg"
            : "/images/user02.jpg";

    const [messages, setMessages] =
        useState(initialMessages);

    const [input, setInput] = useState("");

    const sendMessage = () => {
        if (!input.trim()) return;
        setMessages((prev) => [
            ...prev,
            {
                id: Date.now(),
                text: input.trim(),
                isMine: true,
            },
        ]);
        setInput("");
    };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <Link
                        href="/dm"
                        className={styles.back}
                        aria-label="DM一覧に戻る">
                        ‹
                    </Link>
                    <h1 className={styles.title}>
                        dm
                    </h1>
                </div>
                <div className={styles.profile}>
                    <img
                        src={userImage}
                        alt=""
                        className={styles.profileImage}/>
                    <p>松野　秋季</p>
                </div>
            </header>
            <div className={styles.chatList}>
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`${styles.messageRow}
                            ${message.isMine
                                ? styles.mine
                                : styles.other}`}>
                        {!message.isMine && (
                            <img
                                src={userImage}
                                alt=""
                                className={styles.chatIcon}/>
                        )}
                        <div className={styles.bubble}>
                            {message.text}
                        </div>
                    </div>
                ))}
            </div>
            <form
                className={styles.inputArea}
                onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                }}
            >
                <div className={styles.inputBox}>
                    <input
                        type="text"
                        placeholder="メッセージを入力..."
                        aria-label="メッセージ"
                        value={input}
                        onChange={(e) =>
                            setInput(e.target.value)
                        }
                    />
                    <button
                        type="submit"
                        className={styles.sendButton}
                        disabled={!input.trim()}
                        aria-label="メッセージを送信"
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M22 2L7 17" />
                            <path d="M22 2L15 22L7 17L2 9L22 2Z" />
                        </svg>
                    </button>
                </div>
            </form>
        </main>
    );
}
