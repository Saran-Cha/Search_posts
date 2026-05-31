import React from "react";
import styles from "../styles/EmptyMessage.module.css";

const EmptyMessage = ({ message = "No results found." }) => (
  <div className={styles.emptyContainer}>
    <p>{message}</p>
  </div>
);

export default EmptyMessage;
