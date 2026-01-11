import React from "react";

export default function FullscreenImage({ src, children }) {
  return (
    <div className="fs-image">
      <div className="image-wrap">
        <img src={src} alt="" className="fs-img" />
        {children}
      </div>
    </div>
  );
}
