"use client";

import FloatingAIBot from "./FloatingAIBot";

// 全站只保留真正的浮動元件，避免把整頁型元件渲染到每個路由造成跑版。
export default function GlobalWidgets() {
  return <FloatingAIBot />;
}
