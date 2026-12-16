"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./BottomNavigation.module.css";

const navItems = [
    { href: "/timeline", icon: "🏠", label: "Timeline" },
    { href: "/artist", icon: "🎨", label: "Artist" },
    { href: "/buddy", icon: "🤝", label: "Buddy" },
    { href: "/dm", icon: "💬", label: "DM" },
    { href: "/profile", icon: "👤", label: "Profile" },
];

export default function BottomNavigation() {
    const pathname = usePathname();

    return (
        <nav className={styles.nav} aria-label="Bottom navigation">
            {navItems.map(({ href, icon, label }) => {
                const isActive = pathname === href || pathname.startsWith(`${href}/`);
                return <Link key={label} href={href} className={`${styles.item} ${isActive ? styles.activeItem : ""}`} aria-current={isActive ? "page" : undefined}>
                    <span className={styles.icon} aria-hidden="true">{icon}</span>
                    <span className={styles.label}>{label}</span>
                </Link>;
            })}
        </nav>
    );
}
