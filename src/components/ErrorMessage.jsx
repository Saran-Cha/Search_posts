import React from "react";
import styles from "../styles/ErrorMessage.module.css";

const ErrorMessage = ({ message, onRetry }) => (
  <div className={styles.errorContainer}>
    <p className={styles.errorMessage}>Error: {message}</p>
    <button onClick={onRetry} className={styles.retryButton}>
      Retry
    </button>
  </div>
);

export default ErrorMessage;
