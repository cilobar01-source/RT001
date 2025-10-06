"use client";
import { useEffect, useState } from "react";
import { db } from "@/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export default function SmartInfo() {
  const [text, setText] = useState("Memuat pengumuman...");
  const [notif, setNotif] = useState("");

  useEffect(() => {
    const q = query(collection(db, "pengumuman"), orderBy("tanggal", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => d.data());
      const darurat = data.filter((d) => d.prioritas === "darurat" && d.status === "aktif");
      const bidangList = ["RT", "PKK", "Karang"];
      let final = "";
      bidangList.forEach((b) => {
        const perBidang = data.filter((d) => d.bidang === b && d.status === "aktif");
        final +=
          (darurat.length ? "🚨 " + darurat.map((d) => d.judul).join(" | ") + " | " : "") +
          perBidang
            .map((d) => `📢 [${b}] ${new Date(d.tanggal).toLocaleDateString("id-ID")} — ${d.judul}`)
            .join(" | ");
      });
      setText(final || "Belum ada pengumuman aktif");
      setNotif("🔔 Pengumuman terbaru masuk!");
      setTimeout(() => setNotif(""), 4000);
    });
    return unsub;
  }, []);

  return (
    <>
      <section className="running-text-container">
        <div className="running-text">
          <span>{text}</span>
        </div>
      </section>
      {notif && <div className="notif-popup">{notif}</div>}
    </>
  );
}
