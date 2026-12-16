"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/BottomNavigation";
import { TimelineUserPost, timelineUserPostsKey } from "../user-posts";
import styles from "./NewPost.module.css";

type MetaField = "artist" | "location";

function readPosts(): TimelineUserPost[] {
    try {
        const value: unknown = JSON.parse(window.localStorage.getItem(timelineUserPostsKey) ?? "[]");
        return Array.isArray(value) ? value.filter((item): item is TimelineUserPost => item && typeof item.id === "string" && typeof item.image === "string") : [];
    } catch {
        return [];
    }
}

async function compressImage(file: File): Promise<string> {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("画像を読み込めませんでした");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL("image/jpeg", 0.82);
}

export default function NewTimelinePost() {
    const router = useRouter();
    const fileInput = useRef<HTMLInputElement>(null);
    const [text, setText] = useState("");
    const [imagePreview, setImagePreview] = useState("");
    const [imageData, setImageData] = useState("");
    const [artist, setArtist] = useState("");
    const [location, setLocation] = useState("");
    const [editingField, setEditingField] = useState<MetaField | null>(null);
    const [metaDraft, setMetaDraft] = useState("");
    const [imageError, setImageError] = useState("");

    useEffect(() => {
        if (!imagePreview || imagePreview.startsWith("data:")) return;
        return () => URL.revokeObjectURL(imagePreview);
    }, [imagePreview]);

    async function selectImage(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];
        if (!file) return;
        setImageError("");
        setImageData("");
        setImagePreview(URL.createObjectURL(file));
        try {
            setImageData(await compressImage(file));
        } catch {
            setImageData("");
            setImageError("この画像を読み込めませんでした。別の画像を選んでください。");
        }
        event.target.value = "";
    }

    function editMeta(field: MetaField) {
        setEditingField(field);
        setMetaDraft(field === "artist" ? artist : location);
    }

    function saveMeta() {
        if (editingField === "artist") setArtist(metaDraft.trim());
        if (editingField === "location") setLocation(metaDraft.trim());
        setEditingField(null);
    }

    function publishPost() {
        if (!imageData) {
            setImageError("投稿する写真を選択してください。");
            return;
        }
        const post: TimelineUserPost = {
            id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            text: text.trim(),
            image: imageData,
            artist,
            location,
            createdAt: Date.now(),
        };
        try {
            window.localStorage.setItem(timelineUserPostsKey, JSON.stringify([post, ...readPosts()].slice(0, 8)));
            router.push("/timeline");
        } catch {
            setImageError("画像を保存できませんでした。サイズの小さい画像を選んでください。");
        }
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <button type="button" onClick={() => router.push("/timeline")} aria-label="タイムラインに戻る">‹</button>
                <h1>timeline</h1>
            </header>
            <section className={styles.composer}>
                <textarea className={styles.textInput} value={text} onChange={(event) => setText(event.target.value)} placeholder="今の気持ちをシェアしよう" aria-label="投稿内容" />
                <button type="button" className={styles.imageFrame} onClick={() => fileInput.current?.click()} aria-label="写真を選択">
                    {imagePreview ? <img src={imagePreview} alt="選択した写真" /> : <span className={styles.imagePlaceholder}><span>▧</span><small>写真を選択</small></span>}
                    <span className={styles.photoBadge} aria-hidden="true">▣</span>
                </button>
                <input ref={fileInput} className={styles.fileInput} type="file" accept="image/*" onChange={selectImage} />
            </section>
            {imageError && <p className={styles.error}>{imageError}</p>}
            <button type="button" className={styles.metaRow} onClick={() => editMeta("artist")}>
                <span className={styles.metaIcon} aria-hidden="true">♙</span>
                <span>{artist || "アーティストをタグ付けする"}</span>
                {artist && <span className={styles.clearMeta} onClick={(event) => { event.stopPropagation(); setArtist(""); }}>×</span>}
            </button>
            <button type="button" className={styles.metaRow} onClick={() => editMeta("location")}>
                <span className={styles.metaIcon} aria-hidden="true">♧</span>
                <span>{location || "位置情報を追加する"}</span>
                {location && <span className={styles.clearMeta} onClick={(event) => { event.stopPropagation(); setLocation(""); }}>×</span>}
            </button>
            <button type="button" className={styles.publishButton} onClick={publishPost}>投稿する</button>
            <Nav />
            {editingField && <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="meta-title">
                <div className={styles.metaDialog}>
                    <h2 id="meta-title">{editingField === "artist" ? "アーティストをタグ付け" : "位置情報を追加"}</h2>
                    <input autoFocus value={metaDraft} onChange={(event) => setMetaDraft(event.target.value)} placeholder={editingField === "artist" ? "アーティスト名" : "場所"} />
                    <div><button type="button" onClick={() => setEditingField(null)}>キャンセル</button><button type="button" onClick={saveMeta}>保存</button></div>
                </div>
            </div>}
        </main>
    );
}
