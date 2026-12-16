"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/BottomNavigation";
import { BuddyListing, buddyCustomListingsKey } from "../data";
import styles from "./NewBuddy.module.css";

const conditionOptions = ["女性限定", "男性限定", "認証済みの方", "同年代", "20歳以上", "事前通話OK", "未成年限定", "その他"];

export default function NewBuddyListing() {
    const router = useRouter();
    const [isPreview, setIsPreview] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [event, setEvent] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [venue, setVenue] = useState("");
    const [description, setDescription] = useState("");
    const [conditions, setConditions] = useState<string[]>([]);

    function toggleCondition(condition: string) {
        setConditions((current) => current.includes(condition) ? current.filter((item) => item !== condition) : [...current, condition]);
    }

    function postListing() {
        const listing: BuddyListing = {
            id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            event: event.trim(),
            date: date.trim(),
            time: time.trim(),
            venue: venue.trim(),
            description: description.trim(),
            condition: conditions.length ? conditions.join("・") : "条件なし",
            username: "ユーザー名",
            age: 20,
            profile: "よろしくお願いします！",
            avatar: "👩🏻‍🎤",
            owner: true,
        };

        try {
            const saved: unknown = JSON.parse(window.localStorage.getItem(buddyCustomListingsKey) ?? "[]");
            const listings = Array.isArray(saved) ? saved : [];
            window.localStorage.setItem(buddyCustomListingsKey, JSON.stringify([...listings, listing]));
        } catch {
            window.localStorage.setItem(buddyCustomListingsKey, JSON.stringify([listing]));
        }
        setShowSuccess(true);
    }

    function finishSuccess() {
        setShowSuccess(false);
        setIsPreview(false);
        setEvent("");
        setDate("");
        setTime("");
        setVenue("");
        setDescription("");
        setConditions([]);
        window.dispatchEvent(new Event("livie:buddy-listings-updated"));
        router.push("/buddy?tab=owned");
    }

    const previewListing = {
        event: event || "募集名",
        date: date || "日程",
        time: time || "時間",
        venue: venue || "場所",
        description: description || "募集内容",
        condition: conditions.length ? conditions.join("・") : "条件なし",
    };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <button type="button" onClick={() => isPreview ? setIsPreview(false) : router.push("/buddy?tab=owned")} aria-label="戻る">‹</button>
                <h1>buddy</h1>
            </header>
            {!isPreview ? <section className={styles.form}>
                <label className={styles.field}>
                    <span>募集名</span>
                    <input value={event} onChange={(e) => setEvent(e.target.value)} />
                </label>
                <div className={styles.splitFields}>
                    <label className={styles.field}><span>日程</span><input value={date} onChange={(e) => setDate(e.target.value)} placeholder="例：2026年8月22日" /></label>
                    <label className={styles.field}><span>時間</span><input value={time} onChange={(e) => setTime(e.target.value)} placeholder="例：16:00~開演" /></label>
                </div>
                <label className={styles.field}>
                    <span>場所</span>
                    <input value={venue} onChange={(e) => setVenue(e.target.value)} />
                </label>
                <label className={`${styles.field} ${styles.descriptionField}`}>
                    <span>募集内容</span>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </label>
                <fieldset className={styles.conditions}>
                    <legend>募集条件</legend>
                    <div className={styles.conditionOptions}>
                        {conditionOptions.map((condition) => <button type="button" key={condition} className={conditions.includes(condition) ? styles.conditionSelected : ""} aria-pressed={conditions.includes(condition)} onClick={() => toggleCondition(condition)}>{condition}</button>)}
                    </div>
                </fieldset>
                <button type="button" className={styles.nextButton} disabled={!event.trim()} onClick={() => setIsPreview(true)}>確認へ進む</button>
            </section> : <section className={styles.preview}>
                <h2>{previewListing.event}</h2>
                <p className={styles.eventInfo}><span>▣</span>{previewListing.date}</p>
                <p className={styles.eventInfo}><span>◷</span>{previewListing.time}</p>
                <p className={styles.eventInfo}><span>♧</span>{previewListing.venue}</p>
                <section className={styles.previewSection}><h3>募集内容</h3><p>{previewListing.description}</p></section>
                <section className={styles.previewSection}><h3>募集条件</h3><p>・{previewListing.condition}</p></section>
                <section className={styles.previewSection}><h3>募集者のプロフィール</h3><div className={styles.profile}><span>👩🏻‍🎤</span><p>ユーザー名<br />20才<br />よろしくお願いします！</p></div></section>
                <div className={styles.confirmArea}>
                    <p>こちらの内容で投稿してよろしいですか？</p>
                    <div><button type="button" onClick={postListing}>はい</button><button type="button" onClick={() => setIsPreview(false)}>いいえ</button></div>
                </div>
            </section>}
            <Nav />
            {showSuccess && <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="success-message">
                <div className={styles.modal}>
                    <p id="success-message">投稿が完了しました！<br />ホームへ戻ります。</p>
                    <button type="button" onClick={finishSuccess}>OK</button>
                </div>
            </div>}
        </main>
    );
}
