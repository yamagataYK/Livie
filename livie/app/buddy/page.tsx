"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Nav from "../components/BottomNavigation";
import { BuddyListing, buddyApplicationsKey, buddyCustomListingsKey, buddyLikesKey, buddyListings } from "./data";
import styles from "./Buddy.module.css";

type BuddyTab = "探す" | "募集" | "決定済み";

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

export default function Buddy() {
    const [activeTab, setActiveTab] = useState<BuddyTab>("探す");
    const [likedOnly, setLikedOnly] = useState(false);
    const [likedIds, setLikedIds] = useState<string[]>([]);
    const [appliedIds, setAppliedIds] = useState<string[]>([]);
    const [customListings, setCustomListings] = useState<BuddyListing[]>([]);

    useEffect(() => {
        const queryTab = new URLSearchParams(window.location.search).get("tab");
        if (queryTab === "decided") setActiveTab("決定済み");
        if (queryTab === "owned") setActiveTab("募集");
        setLikedIds(readIds(buddyLikesKey));
        setAppliedIds(readIds(buddyApplicationsKey));
        setCustomListings(readCustomListings());
        const refreshOwnedListings = () => {
            setCustomListings(readCustomListings());
            setActiveTab("募集");
        };
        window.addEventListener("livie:buddy-listings-updated", refreshOwnedListings);
        return () => window.removeEventListener("livie:buddy-listings-updated", refreshOwnedListings);
    }, []);

    const visibleListings = useMemo(() => {
        const sourceListings = activeTab === "募集" ? customListings : buddyListings;
        return sourceListings.filter((listing) => {
            if (activeTab === "募集") return true;
            if (listing.owner) return false;
            if (activeTab === "決定済み" && !appliedIds.includes(listing.id)) return false;
            if (activeTab === "探す" && appliedIds.includes(listing.id)) return false;
            if (activeTab === "探す" && likedOnly && !likedIds.includes(listing.id)) return false;
            return true;
        });
    }, [activeTab, appliedIds, customListings, likedIds, likedOnly]);

    return (
        <main className={styles.page}>
            <header className={styles.header}><h1 className={styles.title}>buddy</h1></header>
            <div className={styles.tabs} role="tablist" aria-label="同行者募集">
                {(["探す", "募集", "決定済み"] as BuddyTab[]).map((tab) => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>)}
            </div>

            {activeTab === "探す" && <div className={styles.filters}>
                <button type="button" className={`${styles.filterButton} ${likedOnly ? styles.filterActive : ""}`} aria-pressed={likedOnly} onClick={() => setLikedOnly((current) => !current)}>いいね欄</button>
            </div>}

            {visibleListings.length > 0 ? <section className={styles.listings} aria-label={activeTab === "決定済み" ? "応募済みの募集" : activeTab === "募集" ? "自分が投稿した募集" : "募集中のライブ"}>
                {visibleListings.map((listing) => <article className={styles.listingCard} key={listing.id}>
                    <div className={styles.badges}><span>募集中</span><span>認証済み</span></div>
                    <h2>{listing.event}</h2>
                    <p className={styles.info}><span aria-hidden="true">▣</span>{listing.date}</p>
                    <p className={styles.info}><span aria-hidden="true">◷</span>{listing.time}</p>
                    <p className={styles.info}><span aria-hidden="true">♧</span>{listing.venue}</p>
                    <p className={styles.description}>{listing.description}</p>
                    <Link className={styles.detailButton} href={`/buddy/${listing.id}`}>詳細を見る</Link>
                </article>)}
            </section> : <section className={styles.emptyState}>
                <p>{activeTab === "募集" ? "あなたが募集中の投稿はありません" : activeTab === "決定済み" ? "応募した募集はありません" : likedOnly ? "いいねした募集はありません" : "条件に合う募集はありません"}</p>
            </section>}
            {activeTab === "募集" && <Link href="/buddy/new" className={styles.createButton} aria-label="募集を作成">＋</Link>}
            <Nav />
        </main>
    );
}
