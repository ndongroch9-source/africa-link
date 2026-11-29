"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MarketplacePage() {
  const [produits, setProduits] = useState<any[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  useEffect(() => {
    // On lit SEULEMENT ce qui existe, on ne crée JAMAIS de faux produits !
    const sauves = JSON.parse(localStorage.getItem("produits_marketplace") || "[]");
    // Sécurité : si c'est un ancien faux produit, on l'enlève
    const vrais = sauves.filter((p: any) => {
      const fauxNoms = ["iPhone 12 - Très bon état", "Chaussures Nike Air Force - Neuve", "Ordinateur HP - Pour études", "Coiffure / Tresses à domicile"];
      return !fauxNoms.includes(p.nom);
    });
    // Si on a enlevé des faux, on sauvegarde la vraie liste
    if (vrais.length !== sauves.length) {
      localStorage.setItem("produits_marketplace", JSON.stringify(vrais));
    }
    setProduits(vrais);
  }, []);

  function supprimerUnProduit(id: string, e: any) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Tu veux VRAIMENT supprimer ce produit ?")) return;
    const reste = produits.filter((p: any) => p.id !== id);
    localStorage.setItem("produits_marketplace", JSON.stringify(reste));
    setProduits(reste);
    alert("🗑️ Produit supprimé !");
  }

  function supprimerTout() {
    if (!confirm("Tu veux supprimer TOUS les produits ?")) return;
    localStorage.setItem("produits_marketplace", JSON.stringify([]));
    setProduits([]);
    alert("✅ Tout supprimé ! Marketplace vide !");
  }

  const filtres = produits.filter((p: any) => {
    const okRecherche = (p.nom + " " + p.lieu + " " + p.vendeur).toLowerCase().includes(recherche.toLowerCase());
    const okCat = categorie === "toutes" || p.categorie === categorie;
    return okRecherche && okCat;
  });

  const categories = [
    { id: "toutes", label: "✨ Toutes", couleur: "#111" },
    { id: "telephones", label: "📱 Téléphones", couleur: "#1565C0" },
    { id: "mode", label: "👟 Mode", couleur: "#E91E63" },
    { id: "informatique", label: "💻 Informatique", couleur: "#FF9800" },
    { id: "maison", label: "🏠 Maison", couleur: "#795548" },
    { id: "services", label: "💇 Services", couleur: "#00C853" },
    { id: "vehicules", label: "🚗 Véhicules", couleur: "#9C27B0" },
  ];

  return (
    <div style={{ padding: "15px", maxWidth: "800px", margin: "0 auto", paddingBottom: "90px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: "0", fontSize: "26px" }}>🛒 Marketplace</h1>
        <Link href="/marketplace/vendre" style={{ background: "#FF9800", color: "white", padding: "10px 15px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", fontSize: "13px" }}>➕ VENDRE</Link>
      </div>
      <p style={{ color: "#666", marginTop: "5px" }}>Que des vraies ventes !</p>

      {/* BOUTON POUR TOUT EFFACER - A GARDER POUR TOI */}
      {produits.length > 0 && (
        <button onClick={supprimerTout} style={{ background: "#FFEBEE", color: "#E53935", border: "1px solid #E53935", padding: "10px", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "10px" }}>
          🗑️ SUPPRIMER TOUS LES FAUX PRODUITS
        </button>
      )}

      <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="🔍 Rechercher..." style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid #ddd", boxSizing: "border-box", marginTop: "10px" }} />

      <div style={{ display: "flex", gap: "8px", marginTop: "12px", overflowX: "auto", paddingBottom: "5px" }}>
        {categories.map((c: any) => (
          <button key={c.id} onClick={() => setCategorie(c.id)} style={{ padding: "10px 16px", borderRadius: "20px", border: "1px solid #ddd", background: categorie === c.id ? c.couleur : "white", color: categorie === c.id ? "white" : "black", fontWeight: "bold", whiteSpace: "nowrap" }}>{c.label}</button>
        ))}
      </div>

      <p style={{ marginTop: "15px", fontWeight: "bold" }}>{filtres.length} produit{filtres.length > 1 ? "s" : ""}</p>

      {filtres.length === 0 && (
        <div style={{ textAlign: "center", background: "#f9f9f9", padding: "30px", borderRadius: "15px" }}>
          <p style={{ fontSize: "40px", margin: "0" }}>🛒</p>
          <p>Marketplace vide ! C'est parfait !</p>
          <p>Crée ta 1ère VRAIE vente !</p>
          <Link href="/marketplace/vendre" style={{ background: "#FF9800", color: "white", padding: "12px 20px", borderRadius: "20px", textDecoration: "none", fontWeight: "bold", display: "inline-block", marginTop: "10px" }}>➕ VENDRE MON 1er PRODUIT</Link>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {filtres.map((p: any) => (
          <div key={p.id} style={{ border: "1px solid #eee", borderRadius: "15px", overflow: "hidden", background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", position: "relative", opacity: p.vendu ? 0.6 : 1 }}>
            {/* BOUTON POUBELLE SUR CHAQUE PRODUIT */}
            <button onClick={(e) => supprimerUnProduit(p.id, e)} style={{ position: "absolute", top: "8px", right: "8px", background: "red", color: "white", border: "none", borderRadius: "50%", width: "32px", height: "32px", fontWeight: "bold", fontSize: "16px", zIndex: 10, cursor: "pointer" }}>🗑️</button>
            <Link href={`/marketplace/${p.id}`} style={{ textDecoration: "none", color: "black" }}>
              {p.photos && p.photos.length > 0 ? (
                <img src={p.photos[0]} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
              ) : (
                <div style={{ background: "#f5f5f5", fontSize: "50px", textAlign: "center", padding: "30px 0" }}>📦</div>
              )}
              {p.vendu && <div style={{ background: "#E53935", color: "white", textAlign: "center", padding: "5px", fontWeight: "bold", fontSize: "13px" }}>❌ VENDU</div>}
              <div style={{ padding: "12px" }}>
                <h3 style={{ margin: "0", fontSize: "15px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: "40px" }}>{p.nom}</h3>
                <p style={{ margin: "8px 0 0", color: "#E53935", fontWeight: "bold", fontSize: "16px" }}>{p.prix}</p>
                <p style={{ margin: "5px 0 0", color: "#666", fontSize: "12px" }}>📍 {p.lieu}</p>
                <p style={{ margin: "3px 0 0", color: "#666", fontSize: "12px" }}>👤 {p.vendeur}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <Link href="/marketplace/vendre" style={{ position: "fixed", bottom: "20px", left: "50%", transform: "translateX(-50%)", background: "#FF9800", color: "white", padding: "15px 25px", borderRadius: "30px", textDecoration: "none", fontWeight: "bold", boxShadow: "0 5px 15px rgba(0,0,0,0.3)", whiteSpace: "nowrap", zIndex: 100 }}>
        ➕ VENDRE UN PRODUIT
      </Link>
    </div>
  );
}