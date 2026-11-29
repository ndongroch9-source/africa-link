"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function DetailProduit() {
  const params = useParams();
  const router = useRouter();
  const [produit, setProduit] = useState<any>(null);
  const [photoGrande, setPhotoGrande] = useState<string | null>(null);
  const [nomAcheteur, setNomAcheteur] = useState("");
  const [telAcheteur, setTelAcheteur] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("produits_marketplace") || "[]");
    const trouve = data.find((p: any) => p.id === params.id);
    setProduit(trouve);
    if (trouve?.photos?.length > 0) setPhotoGrande(trouve.photos[0]);
  }, [params.id]);

  if (!produit) return <div style={{ padding: "20px", textAlign: "center" }}><p>Chargement...</p><Link href="/marketplace">← Retour</Link></div>;

  function copier(t: string) { navigator.clipboard.writeText(t); alert("Copié : " + t); }

  function acheter() {
    if (!nomAcheteur || !telAcheteur) { alert("Mets ton nom et ton téléphone pour acheter !"); return; }
    if (!confirm("Tu veux VRAIMENT acheter " + produit.nom + " à " + produit.prix + " ?")) return;
    const tous = JSON.parse(localStorage.getItem("produits_marketplace") || "[]");
    const maj = tous.map((p: any) => p.id === produit.id ? { ...p, vendu: true, acheteur: nomAcheteur, telAcheteur: telAcheteur } : p);
    localStorage.setItem("produits_marketplace", JSON.stringify(maj));
    setProduit({ ...produit, vendu: true, acheteur: nomAcheteur });
    alert("🎉 Commande réservée ! Contacte vite le vendeur sur WhatsApp pour payer et récupérer !");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <Link href="/marketplace">← Retour Marketplace</Link>

      {produit.vendu && <div style={{ background: "#E53935", color: "white", padding: "12px", borderRadius: "10px", textAlign: "center", marginTop: "15px", fontWeight: "bold" }}>❌ CE PRODUIT EST VENDU à {produit.acheteur}</div>}

      {produit.photos && produit.photos.length > 0 ? (
        <div style={{ marginTop: "15px" }}>
          <img src={photoGrande || produit.photos[0]} onClick={() => window.open(photoGrande || produit.photos[0], "_blank")} style={{ width: "100%", height: "340px", objectFit: "cover", borderRadius: "15px", cursor: "pointer" }} />
          {produit.photos.length > 1 && (
            <div style={{ display: "flex", gap: "8px", overflowX: "auto", marginTop: "10px" }}>
              {produit.photos.map((p: string, i: number) => (
                <img key={i} src={p} onClick={() => setPhotoGrande(p)} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px", cursor: "pointer", border: (photoGrande || produit.photos[0]) === p ? "3px solid #FF9800" : "2px solid #eee", flexShrink: 0 }} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginTop: "15px", background: "#f9f9f9", padding: "40px", borderRadius: "15px", textAlign: "center", fontSize: "50px" }}>📦</div>
      )}

      <h1 style={{ marginTop: "15px", marginBottom: "5px" }}>{produit.nom}</h1>
      <p style={{ margin: "0", color: "#E53935", fontWeight: "bold", fontSize: "26px" }}>{produit.prix}</p>
      <p style={{ color: "#666", margin: "10px 0 0" }}>📍 {produit.lieu} • 📅 {produit.date}</p>
      <p style={{ background: "#f9f9f9", padding: "12px", borderRadius: "10px" }}>{produit.desc || "Pas de description"}</p>

      {/* VENDEUR */}
      <div style={{ border: "2px solid #eee", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
        <h3 style={{ margin: "0" }}>👤 Vendeur : {produit.vendeur}</h3>
        <p style={{ margin: "10px 0" }}>📱 {produit.telephone}</p>
      </div>

      {/* ACHETER */}
      {!produit.vendu ? (
        <div style={{ border: "2px solid #00C853", padding: "15px", borderRadius: "12px", marginTop: "15px", background: "#E8F5E9" }}>
          <h2 style={{ margin: "0", textAlign: "center" }}>🛒 ACHETER CE PRODUIT</h2>
          <p style={{ textAlign: "center", fontSize: "13px", color: "#666" }}>Remplis et clique sur ACHETER, le vendeur verra ta commande !</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
            <input value={nomAcheteur} onChange={(e) => setNomAcheteur(e.target.value)} placeholder="Ton nom ex : Jean" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input value={telAcheteur} onChange={(e) => setTelAcheteur(e.target.value)} placeholder="Ton téléphone / WhatsApp ex : +241..." style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <button onClick={acheter} style={{ background: "#00C853", color: "white", padding: "16px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "18px" }}>✅ ACHETER - {produit.prix}</button>
            <a href={`https://wa.me/${(produit.telephone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Bonjour " + produit.vendeur + ", je veux acheter : " + produit.nom + " à " + produit.prix + ". Je suis " + (nomAcheteur || "un acheteur") + " - Mon numéro : " + telAcheteur)}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "14px", borderRadius: "10px", fontWeight: "bold", textAlign: "center", display: "block", textDecoration: "none" }}>💬 OU CONTACTER SUR WHATSAPP</a>
            <button onClick={() => copier(produit.telephone)} style={{ background: "white", border: "1px solid #ddd", padding: "12px", borderRadius: "10px", fontWeight: "bold", width: "100%" }}>📋 Copier le numéro du vendeur</button>
          </div>
        </div>
      ) : (
        <div style={{ background: "#f9f9f9", padding: "15px", borderRadius: "12px", marginTop: "15px", textAlign: "center" }}>
          <p>Ce produit a déjà été acheté.</p>
          <button onClick={() => router.push("/marketplace")} style={{ background: "#111", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>Voir les autres produits →</button>
        </div>
      )}
    </div>
  );
}