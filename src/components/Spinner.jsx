import React from "react";
import styles from "../styles/Spinner.module.css";

const Spinner = () => (
  <div className={styles.spinnerContainer}>
    <div className={styles.spinner}></div>
    <p>Загрузка ...</p>
  </div>
);

export default Spinner;
