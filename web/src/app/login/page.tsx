"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import styles from "../auth.module.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message || "Failed to log in");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>ברוכים הבאים</h1>
        <p className={styles.subtitle}>התחברות למערכת Michael</p>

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
          <button type="submit" className={styles.button}>
            התחבר
          </button>
        </form>

        <p className={styles.footerText}>
          עדיין אין לך חשבון?{" "}
          <Link href="/register" className={styles.link}>
            הרשם עכשיו
          </Link>
        </p>
      </div>
    </div>
  );
}
