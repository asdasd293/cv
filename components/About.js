import React from "react";
import FullscreenImage from "./FullscreenImage";
import BackButton from "./BackButton";
import styles from "./About.module.css";

export default function About() {
  return (
    <FullscreenImage src="/images/page-info.png">
      <div className={styles.topRow}>
        <BackButton href="/" variant="white" />
      </div>
    </FullscreenImage>
  );
}
