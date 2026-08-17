"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomeHero() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div id="home" className="hero home-hero">
      <h1>電影小幫手</h1>
      <p className="subtitle">您的個人觀影決策專家</p>
      <div className="hero-mobile-robot">
        <Link className="hero-btn" href="/search">
          探索電影世界
        </Link>
        <img
          src="/images/ai_robot_chair_png_optimized.png"
          alt="AI 機器人客服助手"
          className={`mobile-robot-image ${imageLoaded ? "loaded" : ""}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          loading="lazy"
        />
        {imageError ? (
          <div className="robot-fallback">
            <span className="robot-emoji">🤖</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
