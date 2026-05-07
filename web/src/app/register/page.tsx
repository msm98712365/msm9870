"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import styles from "../auth.module.css";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      return setError("הסיסמאות אינן תואמות");
    }

    try {
      await register(email, password);
    } catch (err: any) {
      setError(err.message || "Failed to create an account");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>יצירת חשבון</h1>
        <p className={styles.subtitle}>הצטרף למערכת Michael עכשיו</p>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form} dir="rtl">
          <div className={styles.inputGroup}>
            <label className={styles.label}>אימייל</label>
            <input
              type="email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>סיסמה</label>
            <input
              type="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>אימות סיסמה</label>
            <input
              type="password"
              className={styles.input}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className={styles.button}>
            הירשם
          </button>
        </form>

        <p className={styles.footerText}>
          כבר יש לך חשבון?{" "}
          <Link href="/login" className={styles.link}>
            התחבר כאן
          </Link>
        </p>
      </div>
    </div>
  );
}
