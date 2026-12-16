"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/BottomNavigation";
import styles from "./Vote.module.css";

const voteKey = "livie:favorite-member-vote";
const members = [
    { name: "name", avatar: "👩🏻‍🎤" },
    { name: "name", avatar: "👩🏼‍🎤" },
    { name: "name", avatar: "👩🏽‍🎤" },
    { name: "name", avatar: "👩🏼" },
];

export default function FavoriteMemberVote() {
    const router = useRouter();
    const [selectedMember, setSelectedMember] = useState<number | null>(null);

    useEffect(() => {
        const savedVote = window.localStorage.getItem(voteKey);
        if (savedVote !== null) setSelectedMember(Number(savedVote));
    }, []);

    function confirmVote() {
        if (selectedMember === null) return;
        window.localStorage.setItem(voteKey, String(selectedMember));
        router.push("/timeline");
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <button className={styles.backButton} type="button" onClick={() => router.push("/timeline")} aria-label="タイムラインに戻る">‹</button>
                <h1>timeline</h1>
            </header>
            <h2 className={styles.heading}>推しメンバー投票</h2>
            <section className={styles.memberList} aria-label="投票するメンバー">
                {members.map((member, index) => {
                    const isSelected = selectedMember === index;
                    return <article className={styles.memberCard} key={index}>
                        <span className={styles.avatar} aria-hidden="true">{member.avatar}</span>
                        <span className={styles.name}>{member.name}</span>
                        <button type="button" className={`${styles.voteButton} ${isSelected ? styles.selected : ""}`} aria-pressed={isSelected} onClick={() => setSelectedMember(index)}>{isSelected ? "投票済み" : "投票する"}</button>
                    </article>;
                })}
            </section>
            <button type="button" className={styles.confirmButton} disabled={selectedMember === null} onClick={confirmVote}>決定</button>
            <Nav />
        </main>
    );
}
