"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MissionsPage() {
  const [missions, setMissions] = useState<any[]>([]);
  const [recherche, setRecherche] = useState("");
  const [filtrePays, setFiltrePays] = useState("Tous");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    // ON NE MONTRE QUE LES MISSIONS PAYÉES !
    // Les "en_attente_paiement" restent cachées
    const publiees = data.filter((m: any) => m.statut !== "en_attente_paiement");
    setMissions(publiees);
  }, []);

  const missionsFiltrees = missions.filter((m) => {
    const texte = ((m.titre || "") + " " + (m.lieu || "") + " " + (m.pays || "")).toLowerCase();
    const matchRecherche = texte.includes(recherche.toLowerCase());
    const matchPays = filtrePays === "Tous" || m.pays === filtrePays;
    return matchRecherche && matchPays;
  });

  function supprimer(id: string) {
    if (!confirm("Supprimer cette mission ?")) return;
    const toutes = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    const reste = toutes.filter((m: any) => m.id !== id);
    localStorage.setItem("mes_missions", JSON.stringify(reste));
    setMissions(reste.filter((m: any) => m.statut !== "en_attente_paiement"));
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ margin: "0" }}>📋 Missions en Afrique - Zone FCFA 🌍</h1>
      <p style={{ color: "#666", fontSize: "14px" }}>Gabon • Congo • Cameroun • Tchad • Sénégal • Mali • Côte d'Ivoire • Bénin • Togo • Niger • Burkina Faso</p>
      <p style={{ color: "#666", fontSize: "14px" }}>Paiement en <b>FCFA (XAF / XOF)</b> via <b>Airtel Money / Mobicash / Orange Money / Wave / MTN MoMo</b> - ✅ Missions vérifiées (10% déjà payés)</p>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="🔍 Rechercher : déménagement, Dakar, Douala, Brazzaville..." style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd", flex: 1 }} />
        <Link href="/missions/nouvelle"><button style={{ background: "#00C853", color: "white", padding: "12px 18px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>+ Proposer</button></Link>
      </div>
      <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "10px" }}>
        {["Tous", "Gabon", "Congo", "Cameroun", "Tchad", "Sénégal", "Mali", "Côte d'Ivoire", "Bénin", "Togo", "Niger", "Burkina Faso"].map((p) => (
          <button key={p} onClick={() => setFiltrePays(p)} style={{ padding: "8px 12px", borderRadius: "20px", border: "1px solid #ddd", whiteSpace: "nowrap", background: filtrePays === p ? "#1565C0" : "white", color: filtrePays === p ? "white" : "black", fontWeight: "bold", fontSize: "13px" }}>{p}</button>
        ))}
      </div>
      {missionsFiltrees.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", background: "#f9f9f9", borderRadius: "12px" }}>
          <p style={{ fontSize: "40px", margin: "0" }}>📭</p>
          <p>Aucune mission publiée pour le moment.</p>
          <p style={{ fontSize: "13px", color: "#777" }}>Les missions apparaissent ici seulement après paiement des 10% à l'app.</p>
          <Link href="/missions/nouvelle"><button style={{ background: "#00C853", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold", marginTop: "10px" }}>➕ Proposer une mission</button></Link>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {missionsFiltrees.map((m) => (
          <div key={m.id} style={{ border: "1px solid #eee", borderRadius: "12px", padding: "15px", background: "white" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><h3 style={{ margin: "0", flex: 1 }}>{m.titre}</h3><button onClick={() => supprimer(m.id)} style={{ background: "none", border: "none", fontSize: "18px" }}>🗑️</button></div>
            <p style={{ margin: "5px 0", color: "#666", fontSize: "13px" }}>📍 {m.pays ? m.pays + " - " : ""}{m.lieu} • ✅ Payée / Vérifiée</p>
            <p style={{ margin: "5px 0", fontSize: "14px", color: "#444" }}>{m.desc || "Pas de description"}</p>
            <div style={{ background: "#E8F5E9", padding: "10px", borderRadius: "10px", marginTop: "10px", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: "bold", color: "#00C853", fontSize: "18px" }}>👷 Gain : {m.gainMissionnaire || m.prix}</span>
              <span style={{ fontSize: "12px", color: "#666" }}>💰 Paiement FCFA</span>
            </div>
            <Link href={`/missions/${m.id}`}><button style={{ background: "#1565C0", color: "white", padding: "12px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "10px" }}>Voir la mission →</button></Link>
          </div>
        ))}
      </div>
      <Link href="/" style={{ display: "block", marginTop: "20px", textAlign: "center" }}>← Retour à l'accueil</Link>
    </div>
  );
}