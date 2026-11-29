"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function NouveauService() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");
  const [categorie, setCategorie] = useState("beaute");
  const [lieu, setLieu] = useState("");
  const [prestataire, setPrestataire] = useState("");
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
    if (!nom || !prix || !lieu || !prestataire || !telephone) { alert("Remplis tout ! Nom, Prix, Lieu, Ton nom, Téléphone"); return; }
    const nouveau = { id: Date.now().toString(), nom, prix: prix + " FCFA", categorie, lieu, prestataire, telephone, desc, photos, date: new Date().toLocaleDateString() };
    const tous = JSON.parse(localStorage.getItem("services_liste") || "[]");
    tous.unshift(nouveau);
    localStorage.setItem("services_liste", JSON.stringify(tous));
    alert("🎉 Ton service est publié !");
    router.push("/services");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }} onPaste={quandOnColle}>
      <h1>➕ Proposer un service</h1>
      <p style={{ background: "#E3F2FD", padding: "12px", borderRadius: "10px" }}>💡 <b>Astuce :</b> Copie une photo et fais <b>Ctrl + V</b> ici pour la coller !</p>
      <form onSubmit={publier} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ton service ex : Tresses, Plomberie, Cours de maths" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Prix ex : 10000" inputMode="numeric" style={{ padding: "14px", borderRadius: "10px", border: "2px solid #1565C0" }} />
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)} style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }}>
          <option value="beaute">💇 Beauté</option>
          <option value="menage">🧹 Ménage</option>
          <option value="reparation">🔧 Réparation</option>
          <option value="transport">🚗 Transport</option>
          <option value="cours">📚 Cours</option>
          <option value="autre">✨ Autre</option>
        </select>
        <input value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Lieu ex : Libreville - Nzeng-Ayong" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={prestataire} onChange={(e) => setPrestataire(e.target.value)} placeholder="Ton nom ex : Marie" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="📱 Ton téléphone / WhatsApp ex : +241..." style={{ padding: "14px", borderRadius: "10px", border: "2px solid #00C853" }} />
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Décris ton service..." rows={4} style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <div style={{ border: "2px dashed #1565C0", borderRadius: "15px", padding: "15px", background: "#E3F2FD", textAlign: "center" }}>
          <p style={{ margin: "0", fontWeight: "bold" }}>📸 Photos du service (max 4)</p>
          <p style={{ fontSize: "13px", color: "#666" }}>Copie une photo et fais <b>Ctrl + V</b> ici<br />OU clique pour choisir</p>
          <button type="button" onClick={() => inputFileRef.current?.click()} style={{ background: "#1565C0", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>📷 CHOISIR DES PHOTOS</button>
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
        </div>
        <button type="submit" style={{ background: "#1565C0", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ PUBLIER MON SERVICE</button>
      </form>
    </div>
  );
}