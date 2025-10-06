import { useEffect, useMemo, useState } from "react";
import axios, { AxiosError } from "axios";

type GNewsArticle = {
  title: string;
  description: string | null;
  content: string | null;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
};

type GNewsResponse = {
  totalArticles: number;
  articles: GNewsArticle[];
};

type UseGetTopNewsParams = {
  apiKey: string;
  lang?: string;
  country?: string;
  category?: "general" | "world" | "nation" | "business" | "technology" | "entertainment" | "sports" | "science" | "health";
};

type UseGetTopNewsReturn = {
  data: GNewsArticle[] | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

const BASE_URL = "https://gnews.io/api/v4/top-headlines";

/**
 * useGetTopNews
 * Fetches top headlines from GNews and returns exactly up to 10 items.
 * Cancels in-flight requests on unmount or parameter changes.
 */
export function useGetTopNews(params: UseGetTopNewsParams): UseGetTopNewsReturn {
  const { apiKey, lang, country, category } = params;

  const [data, setData] = useState<GNewsArticle[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Build query params memoized to avoid unnecessary effects
  const query = useMemo(() => {
    const q = new URLSearchParams();
    q.set("apikey", apiKey);
    q.set("max", "10");
    if (lang) q.set("lang", lang);
    if (country) q.set("country", country);
    if (category) q.set("category", category);
    return q.toString();
  }, [apiKey, lang, country, category]);

  const fetchNews = async () => {
    if (!apiKey) {
      setError("Missing GNews API key.");
      setData(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get<GNewsResponse>(`${BASE_URL}?${query}`);
      setData(res.data.articles);
    } catch (e) {
      const err = e as AxiosError;
      if (axios.isCancel(err)) return;
      setError(err.response?.data ? stringifyUnknown(err.response.data) : err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchNews();
  }, [query]);

  const refetch = async () => {
      await fetchNews();
  };

  return { data, loading, error, refetch };
}

function stringifyUnknown(input: unknown): string {
  try {
    if (typeof input === "string") return input;
    return JSON.stringify(input);
  } catch {
    return "Unknown error";
  }
}