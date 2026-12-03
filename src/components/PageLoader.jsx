"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const finish = () => setTimeout(() => setDone(true), 350);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const fallback = setTimeout(() => setDone(true), 4000);
    return () => { window.removeEventListener("load", finish); clearTimeout(fallback); };
  }, []);
  return (
    <div className={`loader ${done ? "is-done" : ""}`} aria-hidden>
      <img src="/Media/Images/logo.png" alt="" />
    </div>
  );
}
