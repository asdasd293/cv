import React from "react";
import FullscreenImage from "./FullscreenImage";
import styles from "./Home.module.css";

export default function Home({ src = "/images/page-home.png" }) {
  const buttons = [
    { id: "projects", label: "Dự án thực tế", href: "/projects", x: 11, y: 75 },
    { id: "info", label: "Thông tin cá nhân", href: "/about", x: 11, y: 82 },
  ];

  return (
    <FullscreenImage src={src}>
      {buttons.map((b) => (
        <a
          key={b.id}
          className={styles.homeButton}
          href={b.href}
          style={{ left: `${b.x}%`, top: `${b.y}%` }}
        >
          <img
            src="/images/icon-right.png"
            alt=""
            className={styles.homeIconRight}
          />
          <span className={styles.homeLabel}>{b.label}</span>
        </a>
      ))}
    </FullscreenImage>
  );
}
