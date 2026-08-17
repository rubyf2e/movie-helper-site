// 全域常數定義

export const DEFAULT_STORAGE_KEY = "movieWatchlist";

// SSL 配置函數
const getProtocol = () => {
  const sslEnabled = process.env.NEXT_PUBLIC_SSL_ENABLED === "true";
  return sslEnabled ? "https" : "http";
};

const normalizeApiBaseUrl = (url) => {
  if (!url) return url;

  const trimmedUrl = url.endsWith("/") ? url.slice(0, -1) : url;

  try {
    const parsedUrl = new URL(trimmedUrl);
    const pathname = parsedUrl.pathname.replace(/\/+$/, "");

    if (!pathname || pathname === "") {
      parsedUrl.pathname = "/api";
      return parsedUrl.toString().replace(/\/$/, "");
    }

    return parsedUrl.toString().replace(/\/$/, "");
  } catch {
    return trimmedUrl.endsWith("/api") ? trimmedUrl : `${trimmedUrl}/api`;
  }
};

export const convertUrlProtocol = (url) => {
  if (!url) return url;
  const protocol = getProtocol();
  // 如果 URL 已經包含協議，先移除
  if (url.startsWith("http://") || url.startsWith("https://")) {
    url = url.split("://", 1)[1];
  }
  return `${protocol}://${url}`;
};

// 其他全域常數
export const APP_CONFIG = {
  HEADER_HEIGHT: 72,
  REACT_APP_TITLE: process.env.NEXT_PUBLIC_TITLE || "電影小幫手",
  PUBLIC_URL: process.env.NEXT_PUBLIC_URL || "",
  API_BASE_URL: normalizeApiBaseUrl(process.env.NEXT_PUBLIC_API_BASE_URL),
  TMDB_IMG_URL: process.env.NEXT_PUBLIC_TMDB_IMG_URL,
  LINE_LOGIN_CHANNEL_ID: process.env.NEXT_PUBLIC_LINE_LOGIN_CHANNEL_ID,
  DEFAULT_LANGUAGE: process.env.NEXT_PUBLIC_TMDB_MOVIE_LANGUAGE,
  SSL_ENABLED: process.env.NEXT_PUBLIC_SSL_ENABLED === "true",
  PROTOCOL: getProtocol(),
};

// 通知類型常數
export const NOTIFICATION_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
};

// 電影狀態常數
export const MOVIE_STATUS = {
  WATCHED: "watched",
  WATCHING: "watching",
  PLANNED: "planned",
  DROPPED: "dropped",
};

// API 端點常數
export const API_ENDPOINTS = {
  HEALTH: "/health",
  MOVIES: "/movies",
  POPULAR: "/movies/popular",
  VIDEOS: "/movies/videos",
  COMING_SOON: "/movies/coming_soon",
  SEARCH: "/movies/search",
  GENRES: "/movies/genres",
  ANALYZE: "/movies/analyze-movie-preference",
  SEND_TO_LINE: "/line/bot/send-to-line",
  LINE_AUTH_REFRESH: "/line/auth/line/refresh",
  LINE_AUTH_REVOKE: "/line/auth/line/revoke",
  LINE_AUTH_PROFILE: "/line/auth/line/profile",
  LINE_AUTH_BOT_PROFILE: "/line/auth/line/bot/profile",
  LINE_AUTH_VERIFY: "/line/auth/line/verify",
  LINE_AUTH_TOKEN: "/line/auth/line/token",
  LINE_AUTH_TOKEN_PROFILE: "/line/auth/line/token_profile",
  LINE_AUTH_CALLBACK: "/line/auth/line/login/callback",
  LINE_LOGIN_CALLBACK: "/line/auth/line/login/callback",
  CHAT: "/chat",
  CHAT_STREAM: "/chat/stream",
};

// HTTP 請求標頭常數
export const HTTP_HEADERS = {
  CONTENT_TYPE_JSON: "application/json",
  NGROK_SKIP_WARNING: "ngrok-skip-browser-warning",
};

// LINE 相關常數
export const LINE_CONFIG = {
  AUTH_URL: "https://access.line.me/oauth2/v2.1/authorize",
  TOKEN_URL: "https://api.line.me/oauth2/v2.1/token",
  RESPONSE_TYPE: "code",
  SCOPE: "profile openid",
  STORAGE_KEYS: {
    USER: "line_user",
    PROFILE: "line_profile",
    BOT_PROFILE: "line_bot_profile",
    ACCESS_TOKEN: "line_access_token",
    ID_TOKEN: "line_id_token",
    REFRESH_TOKEN: "line_refresh_token",
    EXPIRES_AT: "line_expires_at",
    AUTH_STATE: "line_auth_state",
    AUTH_NONCE: "line_auth_nonce",
    TOKEN_PROFILE: "line_token_profile",
    CODE_VERIFIER: "line_code_verifier",
    CODE_CHALLENGE: "line_code_challenge",
  },
};

// 推薦來源類型
export const RECOMMENDATION_SOURCES = {
  AI: "ai_recommendation",
  MANUAL: "manual_add",
  SEARCH: "search_result",
};
