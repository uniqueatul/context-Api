import { createContext, useState } from "react";

export const AppContext = createContext();

const baseUrl = "http://localhost:4000/posts"; // ✅ define your API base URL

export default function AppContextProvider({ children }) {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(null);

  async function fetchBlogPosts(page = 1) {
    setLoading(true);
    let url = `${baseUrl}?page=${page}`;
    try {
      let res = await fetch(url);
      let data = await res.json();
      console.log("data:", data);

      setPosts(data.posts);
      setTotalPages(data.totalPages);
      setPage(data.page);
    } catch (err) {
      console.log("err:", err);
      setPage(1);
      setPosts([]);
      setTotalPages(null);
    }
    setLoading(false);
  }

  function handlerPageChange(page) {
    setPage(page);
    fetchBlogPosts(page);
  }

  const value = {
    page,
    setPage,
    posts,
    setPosts,
    loading,
    setLoading,
    totalPages,
    setTotalPages,
    fetchBlogPosts,
    handlerPageChange,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
