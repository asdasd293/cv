import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import FullscreenImage from "./FullscreenImage";
import BackButton from "./BackButton";
import styles from "./ProjectDetail.module.css";

export default function ProjectDetail({ id: propId }) {
  const router = useRouter();
  const queryId = router.query.id;
  const idStr = propId || queryId;
  const [id, setId] = useState(null);

  // total number of projects — adjust if your dataset changes
  const total = 9;

  useEffect(() => {
    if (!idStr) return;
    const n = parseInt(idStr, 10);
    if (Number.isNaN(n)) return;
    setId(n);
  }, [idStr]);

  if (!id) return null;

  const prevId = id > 1 ? id - 1 : null;
  const nextId = id < total ? id + 1 : null;

  const goTo = (newId) => {
    router.push(`/projects/${newId}`);
  };

  return (
    <FullscreenImage src={`/images/page-${id}.png`}>
      <div className={styles.topRow}>
        <BackButton href="/projects" />
      </div>

      {prevId && (
        <button
          aria-label={`Previous project ${prevId}`}
          className={`${styles.navBtn} ${styles.prev}`}
          onClick={() => goTo(prevId)}
        >
          <img src="/images/icon-left.png" alt="Prev" />
        </button>
      )}

      {nextId && (
        <button
          aria-label={`Next project ${nextId}`}
          className={`${styles.navBtn} ${styles.next}`}
          onClick={() => goTo(nextId)}
        >
          <img src="/images/icon-right.png" alt="Next" />
        </button>
      )}
    </FullscreenImage>
  );
}
