"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  useEffect(() => {
    // On lit SEULEMENT ce qui existe, on ne crée JAMAIS de faux services !
    const sauves = JSON.parse(localStorage.getItem("services_liste") || "[]");
    setServices(sauves);
  }, []);

  function supprimerUn(id: string, e: any) {
    e.preventDefault(); e.stopPropagation();
    if (!confirm("Supprimer ce service ?")) return;
    const reste = services.filter((s: any) => s.id !== id);
    localStorage.setItem("services_liste", JSON.stringify(reste));
    setServices(reste);
  }

  function supprimerTout() {
    if (!confirm("Supprimer TOUS les services ?")) return;
    localStorage.setItem("services_liste", JSON.stringify([]));
    setServices([]);
  }

  const filtres = services.filter((s: any) => {
    const okRecherche = (s.nom + " " + s.lieu + " " + s.prestataire).toLowerCase().includes(recherche.toLowerCase());
    const okCat = categorie === "toutes" || s.categorie === categorie;
    return okRecherche && okCat;
  });

  const categories = [
    { id: "toutes", label: "✨ Tous", couleur: "#111" },
    { id: "beaute", label: "💇 Beauté", couleur: "#E91E63" },
    { id: "menage", label: "🧹 Ménage", couleur: "#1565C0" },
    { id: "reparation", label: "🔧 Réparation", couleur: "#FF9800" },
    { id: "transport", label: "🚗 Transport", couleur: "#9C27B0" },
    { id: "cours", label: "📚 Cours", couleur: "#00C853" },
    { id: "autre", label: "✨ Autre", couleur: "#795548" },
  ];

  return (
    <div style={{ padding: "15px", maxWidth: "800px", margin: "0 auto", paddingBottom: "90px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: "0", fontSize: "26px" }}>💼 Services</h1>
        <Link href="/services/nouveau" style={{ background: "#1565C0", color: "white", padding: "10px 15px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "13px" }}>➕ PROPOSER</Link>
      </div>
      <p style={{ color: "#666", marginTop: "5px" }}>Trouve un pro près de chez toi, ou propose ton service !</p>

      {services.length > 0 && (
        <button onClick={supprimerTout} style={{ background: "#FFEBEE", color: "#E53935", border: "1px solid #E53935", padding: "10px", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "10px" }}>🗑️ SUPPRIMER TOUS LES SERVICES</button>
      )}

      <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="🔍 Rechercher ex : Coiffure, Plombier, Libreville..." style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid #ddd", boxSizing: "border-box", marginTop: "10px" }} />

      <div style={{ display: "flex", gap: "8px", marginTop: "12px", overflowX: "auto", paddingBottom: "5px" }}>
        {categories.map((c: any) => (
          <button key={c.id} onClick={() => setCategorie(c.id)} style={{ padding: "10px 16px", borderRadius: "20px", border: "1px solid #ddd", background: categorie === c.id ? c.couleur : "white", color: categorie === c.id ? "white" : "black", fontWeight: "bold", whiteSpace: "nowrap" }}>{c.label}</button>
        ))}
      </div>

      <p style={{ marginTop: "15px", fontWeight: "bold" }}>{filtres.length} service{filtres.length > 1 ? "s" : ""}</p>

      {filtres.length === 0 && (
        <div style={{ textAlign: "center", background: "#f9f9f9", padding: "30px", borderRadius: "15px" }}>
          <p style={{ fontSize: "40px", margin: "0" }}>💼</p>
          <p>Aucun service pour le moment !</p>
          <p>Sois le premier à proposer ton service !</p>
          <Link href="/services/nouveau" style={{ background: "#1565C0", color: "white", padding: "12px 20px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", display: "inline-block", marginTop: "10px" }}>➕ PROPOSER MON SERVICE</Link>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {filtres.map((s: any) => (
          <div key={s.id} style={{ border: "1px solid #eee", borderRadius: "15px", overflow: "hidden", background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", position: "relative", opacity: s.reserve ? 0.6 : 1 }}>
            <button onClick={(e) => supprimerUn(s.id, e)} style={{ position: "absolute", top: "8px", right: "8px", background: "red", color: "white", border: "none", borderRadius: "50%", width: "32px", height: "32px", fontWeight: "bold", zIndex: 10, cursor: "pointer" }}>🗑️</button>
            <Link href={`/services/${s.id}`} style={{ textDecoration: "none", color: "black" }}>
              {s.photos && s.photos.length > 0 ? (
                <img src={s.photos[0]} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
              ) : (
                <div style={{ background: "#f5f5f5", fontSize: "50px", textAlign: "center", padding: "30px 0" }}>💼</div>
              )}
              {s.reserve && <div style={{ background: "#1565C0", color: "white", textAlign: "center", padding: "5px", fontWeight: "bold", fontSize: "13px" }}>📅 RÉSERVÉ par {s.clientNom}</div>}
              <div style={{ padding: "12px" }}>
                <h3 style={{ margin: "0", fontSize: "15px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: "40px" }}>{s.nom}</h3>
                <p style={{ margin: "8px 0 0", color: "#1565C0", fontWeight: "bold", fontSize: "16px" }}>{s.prix}</p>
                <p style={{ margin: "5px 0 0", color: "#666", fontSize: "12px" }}>📍 {s.lieu}</p>
                <p style={{ margin: "3px 0 0", color: "#666", fontSize: "12px" }}>👤 {s.prestataire}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <Link href="/services/nouveau" style={{ position: "fixed", bottom: "20px", left: "50%", transform: "translateX(-50%)", background: "#1565C0", color: "white", padding: "15px 25px", borderRadius: "30px", textDecoration: "none", fontWeight: "bold", boxShadow: "0 5px 15px rgba(0,0,0,0.3)", whiteSpace: "nowrap", zIndex: 100 }}>
        ➕ PROPOSER UN SERVICE
      </Link>
    </div>
  );
}