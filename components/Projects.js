import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import styles from "./Projects.module.css";
import BackButton from "./BackButton";

const sample = [
  {
    id: "1",
    title: "WELOG",
    desc: "Nền tảng tư vấn, đặt hàng, vận chuyển hàng hóa xuyên biên giới từ Trung Quốc về Việt Nam.",
    img: "/images/page-1-preview.png",
  },
  {
    id: "2",
    title: "GOM Entertainment",
    desc: "Trang web giới thiệu các dự án âm nhạc của Chi Pu và cho phép đặt hàng lưu niệm, thời trang, thẻ membership dành cho Fandom.",
    img: "/images/page-2-preview.png",
  },
  {
    id: "3",
    title: "Asian Food",
    desc: "Trang web giới thiệu các dự án âm nhạc của Chi Pu và cho phép đặt hàng lưu niệm, thời trang, thẻ membership dành cho Fandom.",
    img: "/images/page-3-preview.png",
  },
  {
    id: "4",
    title: "Food Packing",
    desc: "Trang web giới thiệu các sản phẩm bao bì như gói bọc, màng bọc,...thân thiện với môi trường và dịch vụ in ấn bao bì thẩm mỹ cao.",
    img: "/images/page-4-preview.png",
  },
  {
    id: "5",
    title: "MB Landing Page",
    desc: "Landing Page ra mắt các thẻ ngân hàng dành cho Fandom (Credit + Debit).",
    img: "/images/page-5-preview.png",
  },
  {
    id: "6",
    title: "Chatbiz",
    desc: "Phần mềm CRM giúp tổ chức, lưu trữ và khai thác thông tin khách hàng. Hỗ trợ doanh nghiệp chăm sóc khách hàng đa kênh.",
    img: "/images/page-6-preview.png",
  },
  {
    id: "7",
    title: "COREWORK",
    desc: "Hệ thống quản lý nhân sự HRM/HRIS giúp doanh nghiệp tự động hóa, quản lý tập trung toàn bộ vòng đời nhân viên, từ tuyển dụng, hồ sơ, chấm công, tính lương, bảo hiểm, đào tạo",
    img: "/images/page-7-preview.png",
  },
  {
    id: "8",
    title: "Hàng Order",
    desc: "Trang thương mại điện tử đặt hộ hàng hóa xuyên biên giới Việt - Trung, tối ưu hóa trải nghiệm mua sắm.",
    img: "/images/page-8-preview.png",
  },
  {
    id: "9",
    title: "Bagi",
    desc: "Trang web giới thiệu các sản phẩm phụ kiện điện thoại do chính nhà máy BagiTech sản xuất.",
    img: "/images/page-9-preview.png",
  },
];

export default function Projects() {
  const router = useRouter();
  const [offset, setOffset] = useState(0);
  const visible = 3;
  const maxOffset = Math.max(0, sample.length - visible);

  const onPrev = () => setOffset((o) => Math.max(0, o - 1));
  const onNext = () => setOffset((o) => Math.min(maxOffset, o + 1));

  const goDetail = (id) => router.push(`/projects/${id}`);

  // compute visible indices for the 3 columns (formatted with leading zero)
  const visibleIndices = Array.from({ length: visible }, (_, i) => {
    const idx = offset + i + 1;
    return String(idx).padStart(2, "0");
  });

  const indexPositionClass = (indexStr) => {
    const n = Number(indexStr);
    return n % 2 === 1 ? styles.topIndex : styles.bottomIndex;
  };

  return (
    <div className={styles.container}>
      <div className={styles.topRow}>
        <BackButton href="/" />
      </div>

      <div className={styles.imageSection}>
        <img
          className={styles.contentImage}
          src="/images/content.png"
          alt="content"
        />
        <div className={styles.contentGrid} aria-hidden>
          <div
            className={`${styles.colIndex} ${indexPositionClass(
              visibleIndices[0]
            )} ${styles.alignRight}`}
          >
            {visibleIndices[0]}
          </div>
          <div
            className={`${styles.colIndex} ${indexPositionClass(
              visibleIndices[1]
            )} ${styles.alignCenter}`}
          >
            {visibleIndices[1]}
          </div>
          <div
            className={`${styles.colIndex} ${indexPositionClass(
              visibleIndices[2]
            )} ${styles.alignLeft}`}
          >
            {visibleIndices[2]}
          </div>
        </div>
      </div>

      <div className={styles.sliderSection}>
        {offset > 0 && (
          <button
            className={`${styles.navBtn} ${styles.prev}`}
            onClick={onPrev}
          >
            <img src="/images/icon-left.png" alt="prev" />
          </button>
        )}

        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{ transform: `translateX(-${(100 / visible) * offset}%)` }}
          >
            {sample.map((item) => (
              <div
                key={item.id}
                className={styles.card}
                onClick={() => goDetail(item.id)}
              >
                <img src={item.img} alt={item.title} />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {offset < maxOffset && (
          <button
            className={`${styles.navBtn} ${styles.next}`}
            onClick={onNext}
          >
            <img src="/images/icon-right.png" alt="next" />
          </button>
        )}
      </div>
    </div>
  );
}
