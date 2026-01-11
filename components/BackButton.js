import React from "react";
import { useRouter } from "next/router";
import styles from "./BackButton.module.css";

export default function BackButton({
  onClick,
  children = "Trở về",
  className = "",
  variant = "dark",
  href,
}) {
  const router = useRouter()

  const navigateTo = (target) => {
    if (!target) {
      router.back()
      return
    }
    // absolute URL -> full navigation
    if (/^https?:\/\//.test(target)) {
      window.location.href = target
      return
    }
    // internal route
    router.push(target)
  }

  const handle = onClick || (() => navigateTo(href))
  const variantClass = variant === 'white' ? styles.white : styles.dark

  return (
    <button
      type="button"
      className={`${styles.backBtn} ${variantClass} ${className}`}
      onClick={handle}
    >
      {children}
    </button>
  )
}
