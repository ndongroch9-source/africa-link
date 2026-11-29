"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function NouvelleMission() {
  const router = useRouter();
  const [titre, setTitre] = useState("");
  const [pays, setPays] = useState("Gabon");
  const [lieu, setLieu] = useState("");
  const [desc, setDesc] = useState("");
  const [prixTotal, setPrixTotal] = useState("");
  const [type, setType] = useState("je-propose");
  const [nomCreateur, setNomCreateur] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const inputFileRef = useRef<any>(null);

  // Convertir fichier en texte pour le sauvegarder
  function ajouterFichier(file: any) {
    if (!file) return;
    if (photos.length >= 4) { alert("Max 4 photos !"); return; }
    const reader = new FileReader();
    reader.onload = (e: any) => {
      setPhotos([...photos, e.target.result]);
    };
    reader.readAsDataURL(file);
  }

  // Quand on colle avec Ctrl+V
  function quandOnColle(e: any) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const file = items[i].getAsFile();
        ajouterFichier(file);
        alert("📸 Photo collée !");
      }
    }
  }

  function supprimerPhoto(index: number) {
    setPhotos(photos.filter((_, i) => i !== index));
  }

  function creerMission(e: any) {
    e.preventDefault();
    if (!titre || !lieu || !desc || !prixTotal) { alert("Remplis tout !"); return; }
    const prixNum = parseInt(prixTotal.replace(/[^0-9]/g, "")) || 0;
    const commission = Math.round(prixNum * 0.10);
    const gain = prixNum - commission;
    const nouvelle = {
      id: Date.now().toString(),
      titre, pays, lieu, desc,
      prix: gain + " FCFA",
      prixTotal: prixNum + " FCFA",
      commission: commission + " FCFA",
      gainMissionnaire: gain + " FCFA",
      type,
      nomCreateur: nomCreateur || "Anonyme",
      statut: "en_attente_paiement",
      statutMission: "disponible",
      photos: photos,
      date: new Date().toLocaleDateString(),
    };
    const toutes = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    toutes.unshift(nouvelle);
    localStorage.setItem("mes_missions", JSON.stringify(toutes));
    alert("✅ Mission créée ! Maintenant paie ta commission pour la publier !");
    router.push("/missions");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }} onPaste={quandOnColle}>
      <h1>➕ Nouvelle Mission</h1>
      <p style={{ background: "#FFF3E0", padding: "12px", borderRadius: "10px" }}>
        💡 <b>Astuce Photos :</b> Tu peux copier une photo sur Google / WhatsApp et faire <b>Ctrl + V</b> ici pour la coller !
      </p>

      <form onSubmit={creerMission} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
        <input value={titre} onChange={(e) => setTitre(e.target.value)} placeholder="Titre ex : Déménagement à Nzeng-Ayong" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" onClick={() => setType("je-propose")} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #ddd", background: type === "je-propose" ? "#1565C0" : "white", color: type === "je-propose" ? "white" : "black", fontWeight: "bold" }}>📢 Je propose une mission</button>
          <button type="button" onClick={() => setType("je-cherche-travail")} style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #ddd", background: type === "je-cherche-travail" ? "#00C853" : "white", color: type === "je-cherche-travail" ? "white" : "black", fontWeight: "bold" }}>🙋 Je cherche du travail</button>
        </div>

        <input value={nomCreateur} onChange={(e) => setNomCreateur(e.target.value)} placeholder="Ton nom" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Lieu ex : Libreville - Nzeng-Ayong" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Décris la mission..." rows={4} style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={prixTotal} onChange={(e) => setPrixTotal(e.target.value)} placeholder="Prix total ex : 50000" inputMode="numeric" style={{ padding: "14px", borderRadius: "10px", border: "2px solid #00C853" }} />

        {/* PHOTOS */}
        <div style={{ border: "2px dashed #1565C0", borderRadius: "15px", padding: "15px", background: "#E3F2FD", textAlign: "center" }}>
          <p style={{ margin: "0", fontWeight: "bold", fontSize: "16px" }}>📸 Photos de la mission (max 4)</p>
          <p style={{ margin: "8px 0", fontSize: "13px", color: "#666" }}>1. Copie une photo et fais <b>Ctrl + V</b> ici<br />OU<br />2. Clique sur le bouton pour choisir</p>
          <button type="button" onClick={() => inputFileRef.current?.click()} style={{ background: "#1565C0", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>📷 CHOISIR DES PHOTOS</button>
          <input ref={inputFileRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e: any) => { Array.from(e.target.files).forEach((f: any) => ajouterFichier(f)); }} />
          <input type="file" accept="image/*" capture="environment" style={{ display: "none" }} id="camera-input" onChange={(e: any) => { if (e.target.files[0]) ajouterFichier(e.target.files[0]); }} />

          {photos.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
              {photos.map((p: string, i: number) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={p} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "10px" }} />
                  <button type="button" onClick={() => supprimerPhoto(i)} style={{ position: "absolute", top: "5px", right: "5px", background: "red", color: "white", border: "none", borderRadius: "50%", width: "25px", height: "25px", fontWeight: "bold" }}>X</button>
                </div>
              ))}
            </div>
          )}
          {photos.length === 0 && <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#999" }}>Aucune photo pour le moment</p>}
        </div>

        <button type="submit" style={{ background: "#FF9800", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ CRÉER MA MISSION</button>
      </form>
    </div>
  );
}