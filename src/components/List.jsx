import React from "react";
import Card from "./Card";
import styles from "../styles/List.module.css";

const List = ({ posts }) => (
  <div className={styles.listContainer}>
    {posts.map((post) => (
      <Card key={post.id} post={post} />
    ))}
  </div>
);

export default List;
