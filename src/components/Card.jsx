import React from "react";
import styles from "../styles/Card.module.css";

const Card = ({ post }) => (
  <div className={styles.card}>
    <h3 className={styles.title}>{post.title}</h3>
    <p className={styles.body}>{post.body.substring(0, 100)}...</p> {}
  </div>
);

export default Card;
