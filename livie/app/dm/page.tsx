"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./Dm.module.css";
import Nav from "../components/BottomNavigation";


const users = [
    {
        id: 1,
        name: "松野 秋季",
        image: "/images/user01.jpg",
        message: "フォローありがとうございます！",
        time: "3分前",
        verified: true,
    },
    {
        id: 2,
        name: "松野 秋季",
        image: "/images/user02.jpg",
        message: "フォローありがとうございます！",
        time: "3分前",
        verified: false,
    },
];

export default function Dm() {
    const [search, setSearch] = useState("");
    const filteredUsers = users.filter((user) =>
    user.name.includes(search.trim())
    );
    return (
        <main className={styles.page}>
            <h1 className={styles.title}>dm</h1>
                <div className={styles.searchArea}>
                <div className={styles.searchBox}>
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true">
                        <circle cx="10" cy="10" r="6" />
                        <path d="M15 15L21 21" />
                    </svg>
                    <input
                        type="search"
                        placeholder="ユーザーを検索"
                        aria-label="ユーザーを検索"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.dmList}>
                {filteredUsers.map((user) => (
                    <Link
                        href={`/dm/${user.id}`}
                        className={styles.dmItem}
                        key={user.id}>
                        <img
                            src={user.image}
                            alt=""
                            className={styles.userImage}
                        />
                        <div className={styles.userContent}>
                            <div className={styles.userTop}>
                                <div className={styles.userName}>
                                    {user.name}
                                    {user.verified && (
                                        <span
                                            className={styles.verified}
                                            aria-label="認証済み">
                                            ✓
                                        </span>
                                    )}
                                </div>
                                <span className={styles.time}>
                                    {user.time}
                                </span>
                            </div>
                            <p className={styles.message}>
                                {user.message}
                            </p>
                        </div>
                    </Link>
                ))}
                {filteredUsers.length === 0 && (
                    <p>ユーザーが見つかりませんでした</p>
                )}
            </div>
            <Nav />
        </main>
    )
};