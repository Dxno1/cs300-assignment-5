
import { useCallback, useEffect, useState } from "react";

export default function useBooks() {
  const [retryCount, setRetryCount] = useState(0);

  const [state, setState] = useState({
    status: "loading",
    books: [],
    error: ""
  });

  const retry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadBooks() {
      setState({
        status: "loading",
        books: [],
        error: ""
      });

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/books.json`
        );

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid book data received.");
        }

        if (!ignore) {
          setState({
            status: data.length === 0 ? "empty" : "success",
            books: data,
            error: ""
          });
        }
      } catch (error) {
        if (!ignore) {
          setState({
            status: "error",
            books: [],
            error: error.message || "Unable to load books."
          });
        }
      }
    }

    loadBooks();

    return () => {
      ignore = true;
    };
  }, [retryCount]);

  return {
    ...state,
    retry
  };
}
