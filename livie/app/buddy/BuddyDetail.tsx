"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../components/BottomNavigation";
import { BuddyListing, buddyApplicationsKey, buddyCustomListingsKey, buddyLikesKey, buddyListings } from "./data";
import styles from "./BuddyDetail.module.css";

function readIds(key: string): string[] {
    try {
        const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
        return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
    } catch {
        return [];
    }
}

function readCustomListings(): BuddyListing[] {
    try {
        const value: unknown = JSON.parse(window.localStorage.getItem(buddyCustomListingsKey) ?? "[]");
        return Array.isArray(value) ? value.filter((item): item is BuddyListing => item && typeof item.id === "string" && typeof item.event === "string").map((item) => ({ ...item, owner: true })) : [];
    } catch {
        return [];
    }
}

export default function BuddyDetail({ id }: { id: string }) {
    const router = useRouter();
    const staticListing = buddyListings.find((item) => item.id === id);
    const [customListingState, setCustomListingState] = useState<{ id: string; listing?: BuddyListing }>({ id: "" });
    const [isResolved, setIsResolved] = useState(Boolean(staticListing));
    const customListing = customListingState.id === id ? customListingState.listing : undefined;
    const listing = staticListing ?? customListing;
    const [liked, setLiked] = useState(false);
    const [applied, setApplied] = useState(false);

    useEffect(() => {
        setLiked(readIds(buddyLikesKey).includes(id));
        setApplied(readIds(buddyApplicationsKey).includes(id));
        if (!staticListing) setCustomListingState({ id, listing: readCustomListings().find((item) => item.id === id) });
        setIsResolved(true);
    }, [id, staticListing]);

    function toggleLike() {
        const next = !liked;
        setLiked(next);
        const ids = readIds(buddyLikesKey).filter((item) => item !== id);
        if (next) ids.push(id);
        window.localStorage.setItem(buddyLikesKey, JSON.stringify(ids));
    }

    function applyToListing() {
        const ids = readIds(buddyApplicationsKey);
        if (!ids.includes(id)) ids.push(id);
        window.localStorage.setItem(buddyApplicationsKey, JSON.stringify(ids));
        setApplied(true);
        router.push("/buddy?tab=decided");
    }

    function deleteListing() {
        const remaining = readCustomListings().filter((item) => item.id !== id);
        window.localStorage.setItem(buddyCustomListingsKey, JSON.stringify(remaining));
        window.dispatchEvent(new Event("livie:buddy-listings-updated"));
        router.push("/buddy?tab=owned");
    }

    if (!listing && !isResolved) {
        return <main className={styles.page}><header className={styles.header}><h1>buddy</h1></header><Nav /></main>;
    }

    if (!listing) {
        return <main className={styles.page}><header className={styles.header}><button type="button" onClick={() => router.push("/buddy")} aria-label="戻る">‹</button><h1>buddy</h1></header><p className={styles.notFound}>募集が見つかりませんでした</p><Nav /></main>;
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <button type="button" onClick={() => router.push("/buddy")} aria-label="募集一覧に戻る">‹</button>
                <h1>buddy</h1>
                {listing.owner && <button type="button" className={styles.deleteButton} onClick={deleteListing} aria-label="募集を削除">×</button>}
            </header>
            <div className={styles.content}>
                <span className={styles.status}>募集中</span>
                <h2 className={styles.event}>{listing.event}</h2>
                <p className={styles.eventInfo}><span>▣</span>{listing.date}</p>
                <p className={styles.eventInfo}><span>◷</span>{listing.time}</p>
                <p className={styles.eventInfo}><span>♧</span>{listing.venue}</p>

                <section className={styles.section}>
                    <h3>募集内容</h3>
                    <p className={styles.description}>{listing.description}</p>
                </section>
                <section className={styles.section}>
                    <h3>募集条件</h3>
                    <p className={styles.condition}>・{listing.condition}</p>
                </section>
                <section className={styles.section}>
                    <h3>募集者のプロフィール</h3>
                    <div className={styles.profile}>
                        <span className={styles.avatar} aria-hidden="true">{listing.avatar}</span>
                        <p>{listing.username}<br />{listing.age}才<br />{listing.profile}</p>
                    </div>
                </section>
            </div>
            {!listing.owner && <div className={styles.actionBar}>
                <button type="button" className={`${styles.likeButton} ${liked ? styles.liked : ""}`} onClick={toggleLike} aria-label={liked ? "いいねを取り消す" : "いいね"} aria-pressed={liked}>{liked ? "♥" : "♡"}</button>
                <button type="button" className={styles.applyButton} onClick={applyToListing} disabled={applied}>{applied ? "応募済み" : "応募する"}</button>
            </div>}
            <Nav />
        </main>
    );
}
