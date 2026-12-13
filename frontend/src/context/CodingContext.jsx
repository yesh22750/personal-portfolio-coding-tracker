import { createContext, useCallback, useEffect, useState } from "react";

import { getProblems } from "../services/codingService";
import useAuth from "../hooks/useAuth";

export const CodingContext = createContext(null);

export function CodingProvider({ children }) {
  const { user, loading: authLoading } = useAuth();

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!user) {
      setProblems([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await getProblems();

      const list = Array.isArray(data)
        ? data
        : data?.problems || data?.items || [];

      if (!Array.isArray(list)) {
        throw new Error("Invalid coding problems response.");
      }

      setProblems(list);
    } catch (err) {
      console.error("Coding problems loading failed:", err);

      setError(
        err.response?.data?.message || "Unable to load coding problems.",
      );
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading) return;

    if (user) {
      refresh();
    } else {
      setProblems([]);
      setError("");
    }
  }, [authLoading, user, refresh]);

  return (
    <CodingContext.Provider
      value={{
        problems,
        setProblems,
        loading,
        error,
        refresh,
      }}
    >
      {children}
    </CodingContext.Provider>
  );
}
