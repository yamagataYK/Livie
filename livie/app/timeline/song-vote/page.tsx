"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/BottomNavigation";
import styles from "../vote/Vote.module.css";

const voteKey = "livie:popular-song-vote";
const songs = [
    { name: "Blue Moon", avatar: "🌙" },
    { name: "Starlight", avatar: "✨" },
    { name: "Summer", avatar: "🌻" },
    { name: "My Wish", avatar: "🎵" },
];

export default function PopularSongVote() {
    const router = useRouter();
    const [selectedSong, setSelectedSong] = useState<number | null>(null);

    useEffect(() => {
        const savedVote = window.localStorage.getItem(voteKey);
        if (savedVote !== null) setSelectedSong(Number(savedVote));
    }, []);

    function confirmVote() {
        if (selectedSong === null) return;
        window.localStorage.setItem(voteKey, String(selectedSong));
        router.push("/timeline");
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <button className={styles.backButton} type="button" onClick={() => router.push("/timeline")} aria-label="タイムラインに戻る">‹</button>
                <h1>timeline</h1>
            </header>
            <h2 className={styles.heading}>人気曲投票</h2>
            <section className={styles.memberList} aria-label="投票する曲">
                {songs.map((song, index) => {
                    const isSelected = selectedSong === index;
                    return <article className={styles.memberCard} key={song.name}>
                        <span className={styles.avatar} aria-hidden="true">{song.avatar}</span>
                        <span className={styles.name}>{song.name}</span>
                        <button type="button" className={`${styles.voteButton} ${isSelected ? styles.selected : ""}`} aria-pressed={isSelected} onClick={() => setSelectedSong(index)}>{isSelected ? "投票済み" : "投票する"}</button>
                    </article>;
                })}
            </section>
            <button type="button" className={styles.confirmButton} disabled={selectedSong === null} onClick={confirmVote}>決定</button>
            <Nav />
        </main>
    );
}
