import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Bước 1 – lấy giá trị từ localStorage (nếu có)
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (err) {
      console.warn("useLocalStorage error:", err);
      return initialValue;
    }
  });

  // Bước 2 – mỗi khi value thay đổi → lưu vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn("useLocalStorage save error:", err);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
