import { APP_CONFIG, HTTP_HEADERS } from "../utils/constants";

const API_BASE_URL = APP_CONFIG.API_BASE_URL;

export class MovieAPI {
  // 獲取基本 headers
  static getHeaders(customHeaders = {}) {
    const baseHeaders = {
      "Content-Type": HTTP_HEADERS.CONTENT_TYPE_JSON,
    };

    // 如果是 ngrok URL，添加跳過瀏覽器警告的 header
    if (
      API_BASE_URL &&
      (API_BASE_URL.includes("ngrok") || API_BASE_URL.includes("ngrok.io"))
    ) {
      baseHeaders[HTTP_HEADERS.NGROK_SKIP_WARNING] = "true";
      baseHeaders["Access-Control-Allow-Origin"] = "*";
    }

    return { ...baseHeaders, ...customHeaders };
  }

  static async fetchFromAPI(endpoint, options = {}) {
    try {
      const url = `${API_BASE_URL}${endpoint}`;

      const response = await fetch(url, {
        method: options.method || "GET",
        headers: this.getHeaders(options.headers),
        mode: "cors",
        cache: "no-store",
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "請求失敗");
      }

      return data;
    } catch (error) {
      console.error("API 請求失敗:", error);
      throw error;
    }
  }

  static async getPopularMovies() {
    const response = await this.fetchFromAPI("/movies/popular");
    return response.data;
  }

  static async getComingSoonMovies() {
    const response = await this.fetchFromAPI("/movies/coming_soon");
    return response.data;
  }

  static async searchMovies(query, searchType = "movie") {
    const typeParam =
      searchType !== "movie" ? `&type=${encodeURIComponent(searchType)}` : "";
    const response = await this.fetchFromAPI(
      `/movies/search?q=${encodeURIComponent(query)}${typeParam}`,
    );

    if (searchType === "person") {
      // 對於人物搜尋，回傳完整的回應物件
      return response;
    } else {
      // 對於電影搜尋，只回傳資料陣列
      return response.data;
    }
  }

  static async getMoviesByGenre(genreId) {
    const response = await this.fetchFromAPI(`/movies/genre/${genreId}`);
    return response.data;
  }

  static async getMovieDetails(movieId) {
    try {
      const response = await this.fetchFromAPI(`/movies/${movieId}`);
      return response.data;
    } catch (error) {
      console.error("無法獲取電影詳細資料:", error);
      return null;
    }
  }

  static async getMovieVideos(movieId) {
    try {
      const response = await this.fetchFromAPI(`/movies/videos/${movieId}`);
      return response.data;
    } catch (error) {
      console.error("無法獲取電影預告資料:", error);
      return null;
    }
  }

  static async fetchGenres() {
    try {
      const response = await this.fetchFromAPI("/movies/genres");
      return response.data;
    } catch (error) {
      console.error("無法獲取類型列表:", error);
      return [];
    }
  }

  static getImageURL(posterPath) {
    // 後端已經處理完整的圖片 URL，直接返回
    return (
      posterPath || "https://placehold.co/500x750/1f2937/6b7280?text=無圖片"
    );
  }

  static getRatingColor(vote) {
    if (vote >= 8) return "text-green-400 font-bold";
    if (vote >= 6) return "text-yellow-400";
    return "text-red-400";
  }

  // 發送到 LINE 功能
  static async sendToLine(movieData) {
    try {
      const response = await this.fetchFromAPI("/send-to-line", {
        method: "POST",
        body: JSON.stringify(movieData),
      });
      return response.data;
    } catch (error) {
      console.error("發送到 LINE 失敗:", error);
      throw error;
    }
  }

  // 根據關鍵字獲取推薦電影
  static async getRecommendedMovies(keywords) {
    try {
      // 嘗試使用後端 AI 推薦 API
      const response = await this.fetchFromAPI(
        `/movies/recommend?keywords=${encodeURIComponent(keywords)}`,
      );
      return response.data;
    } catch (error) {
      console.error("AI 推薦失敗，降級到搜尋功能:", error);
      // 降級到搜尋功能
      return await this.searchMovies(keywords);
    }
  }
}

// 保留簡易函式相容於現有頁面（popular / coming-soon / search 頁）
export async function getPopularMovies() {
  return MovieAPI.getPopularMovies();
}

export async function getComingSoonMovies() {
  return MovieAPI.getComingSoonMovies();
}

export async function searchMovies(query) {
  return MovieAPI.searchMovies(query);
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}
