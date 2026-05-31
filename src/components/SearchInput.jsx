import React from "react";
import styles from "../styles/SearchInput.module.css";

const SearchInput = ({ value, onChange }) => (
  <div className={styles.searchInputContainer}>
    <input
      type="text"
      placeholder="Поиск"
      value={value}
      onChange={onChange}
      className={styles.input}
    />
  </div>
);

export default SearchInput;
