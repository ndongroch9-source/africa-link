"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function VendreProduit() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");
  const [categorie, setCategorie] = useState("telephones");
  const [lieu, setLieu] = useState("");
  const [vendeur, setVendeur] = useState("");
  const [telephone, setTelephone] = useState("");
  const [desc, setDesc] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const inputFileRef = useRef<any>(null);

  function ajouterFichier(file: any) {
    if (!file) return;
    if (photos.length >= 4) { alert("Max 4 photos !"); return; }
    const reader = new FileReader();
    reader.onload = (e: any) => setPhotos([...photos, e.target.result]);
    reader.readAsDataURL(file);
  }

  function quandOnColle(e: any) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        ajouterFichier(items[i].getAsFile());
        alert("📸 Photo collée !");
      }
    }
  }

  function publier(e: any) {
    e.preventDefault();
    if (!nom || !prix || !lieu || !vendeur || !telephone) { alert("Remplis tout ! Nom, Prix, Lieu, Ton nom, Téléphone"); return; }
    if (photos.length === 0) { if (!confirm("Tu n'as pas mis de photo ! Tu veux publier sans photo ?")) return; }
    const nouveau = {
      id: Date.now().toString(),
      nom, prix: prix + " FCFA", categorie, lieu, vendeur, telephone, desc, photos,
      date: new Date().toLocaleDateString(),
    };
    const tous = JSON.parse(localStorage.getItem("produits_marketplace") || "[]");
    tous.unshift(nouveau);
    localStorage.setItem("produits_marketplace", JSON.stringify(tous));
    alert("🎉 Ton produit est en vente !");
    router.push("/marketplace");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }} onPaste={quandOnColle}>
      <h1>➕ Vendre un produit</h1>
      <p style={{ background: "#FFF3E0", padding: "12px", borderRadius: "10px" }}>
        💡 <b>Astuce :</b> Copie une photo sur Google / WhatsApp et fais <b>Ctrl + V</b> ici pour la coller !
      </p>

      <form onSubmit={publier} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Qu'est-ce que tu vends ? ex : iPhone 12 128Go" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Prix ex : 185000" inputMode="numeric" style={{ padding: "14px", borderRadius: "10px", border: "2px solid #E53935" }} />

        <select value={categorie} onChange={(e) => setCategorie(e.target.value)} style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }}>
          <option value="telephones">📱 Téléphones</option>
          <option value="mode">👟 Mode</option>
          <option value="informatique">💻 Informatique</option>
          <option value="maison">🏠 Maison</option>
          <option value="services">💇 Services</option>
          <option value="vehicules">🚗 Véhicules</option>
        </select>

        <input value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Lieu ex : Libreville - Nzeng-Ayong" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={vendeur} onChange={(e) => setVendeur(e.target.value)} placeholder="Ton nom ex : Jean" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="📱 Ton téléphone / WhatsApp ex : +241..." style={{ padding: "14px", borderRadius: "10px", border: "2px solid #00C853" }} />
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Décris ton produit : état, taille, raison de vente..." rows={4} style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />

        {/* PHOTOS */}
        <div style={{ border: "2px dashed #FF9800", borderRadius: "15px", padding: "15px", background: "#FFF3E0", textAlign: "center" }}>
          <p style={{ margin: "0", fontWeight: "bold" }}>📸 Photos du produit (max 4)</p>
          <p style={{ fontSize: "13px", color: "#666" }}>Copie une photo et fais <b>Ctrl + V</b> ici<br />OU clique pour choisir</p>
          <button type="button" onClick={() => inputFileRef.current?.click()} style={{ background: "#FF9800", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>📷 CHOISIR DES PHOTOS</button>
          <input ref={inputFileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e: any) => { Array.from(e.target.files).forEach((f: any) => ajouterFichier(f)); }} />
          {photos.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
              {photos.map((p: string, i: number) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={p} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "10px" }} />
                  <button type="button" onClick={() => setPhotos(photos.filter((_, j) => j !== i))} style={{ position: "absolute", top: "5px", right: "5px", background: "red", color: "white", border: "none", borderRadius: "50%", width: "25px", height: "25px", fontWeight: "bold" }}>X</button>
                </div>
              ))}
            </div>
          )}
          {photos.length === 0 && <p style={{ fontSize: "12px", color: "#999", marginTop: "10px" }}>Aucune photo pour le moment</p>}
        </div>

        <button type="submit" style={{ background: "#FF9800", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ METTRE EN VENTE</button>
      </form>
    </div>
  );
}