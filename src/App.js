import React, { useState, useEffect, useMemo } from "react";
import useFetchPosts from "./api/posts"; // Импортируем наш хук
import Card from "./components/Card";
import SearchInput from "./components/SearchInput";
import Spinner from "./components/Spinner";
import ErrorMessage from "./components/ErrorMessage";
import EmptyMessage from "./components/EmptyMessage";
import styles from "./styles/App.module.css"; // Используем CSS Modules

function App() {
  const { posts, loading, error, refetch } = useFetchPosts();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    if (!searchTerm) return posts;
    return posts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [posts, searchTerm]); // Зависимости: posts и searchTerm

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  let content;

  if (loading) {
    content = <Spinner />;
  } else if (error) {
    content = <ErrorMessage message={error.message} onRetry={refetch} />;
  } else if (filteredPosts.length === 0) {
    content = (
      <EmptyMessage
        message={
          searchTerm ? "No posts found for your search." : "No posts available."
        }
      />
    );
  } else {
    content = (
      <div className={styles.listContainer}>
        {filteredPosts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <h1>Posts Viewer</h1>
      </header>
      <main className={styles.mainContent}>
        <SearchInput value={searchTerm} onChange={handleSearchChange} />
        {content}
      </main>
      <footer className={styles.footer}>
        <p>
          &copy; {new Date().getFullYear()} My App. Data from JSONPlaceholder.
        </p>
      </footer>
    </div>
  );
}

export default App;
