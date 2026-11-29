"use client";
import { useState, useEffect } from "react";

export default function EntreprisePage() {
  const [entreprises, setEntreprises] = useState<any[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [showCreer, setShowCreer] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const [nom, setNom] = useState("");
  const [cat, setCat] = useState("Restaurant");
  const [pays, setPays] = useState("Gabon");
  const [ville, setVille] = useState("");
  const [desc, setDesc] = useState("");
  const [tel, setTel] = useState("");
  const [prix, setPrix] = useState("");
  const [nomPatron, setNomPatron] = useState("");
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("mes_entreprises") || "[]");
    setEntreprises(saved);
  }, []);

  function choisirPhoto(e: any) {
    const fichier = e.target.files[0];
    if (!fichier) return;
    const lecteur = new FileReader();
    lecteur.onload = (event: any) => { setPhoto(event.target.result); alert("✅ Photo ajoutée !"); };
    lecteur.readAsDataURL(fichier);
  }

  function creerEntreprise() {
    if (!nom) { alert("Mets le nom de ton entreprise !"); return; }
    if (!tel) { alert("Mets ton WhatsApp !"); return; }
    if (!desc) { alert("Décris ton entreprise !"); return; }
    if (!ville) { alert("Écris ta ville ! Ex : Douala, Dakar, Abidjan..."); return; }

    const emojiMap: any = { "Restaurant": "🍽️", "Beauté": "💅", "Informatique": "💻", "Transport": "🚕", "Alimentation": "🛒", "Services": "🧹", "Mode": "👗", "Santé": "🏥", "Boutique": "🏪" };
    const drapeauMap: any = { "Gabon": "🇬🇦", "Cameroun": "🇨🇲", "Congo": "🇨🇬", "Sénégal": "🇸🇳", "Côte d'Ivoire": "🇨🇮", "Mali": "🇲🇱", "Kenya": "🇰🇪", "Togo": "🇹🇬", "Bénin": "🇧🇯", "Guinée": "🇬🇳", "Burkina Faso": "🇧🇫", "Niger": "🇳🇪", "Tchad": "🇹🇩", "RDC": "🇨🇩", "Rwanda": "🇷🇼", "Madagascar": "🇲🇬" };

    const nouvelle = {
      nom, categorie: cat, pays, ville, description: desc, telephone: tel,
      nomPatron, prix: prix || "Sur devis", photo: photo,
      emoji: emojiMap[cat] || "🏢", drapeau: drapeauMap[pays] || "🌍",
      dateInscription: new Date().toLocaleDateString()
    };

    const maj = [nouvelle, ...entreprises];
    localStorage.setItem("mes_entreprises", JSON.stringify(maj));
    setEntreprises(maj);
    setShowCreer(false);
    setNom(""); setDesc(""); setTel(""); setPrix(""); setNomPatron(""); setPhoto(""); setVille("");
    alert(`🎉 Bravo ! Ton entreprise "${nom}" est créée !\n📍 ${ville}, ${pays}\nLes clients de tout ton pays peuvent te trouver !`);
  }

  function supprimerEntreprise(index: number) {
    if (!confirm("Supprimer ton entreprise ?")) return;
    const reste = entreprises.filter((_, i) => i !== index);
    localStorage.setItem("mes_entreprises", JSON.stringify(reste));
    setEntreprises(reste);
  }

  const PAYS = ["Gabon", "Cameroun", "Congo", "RDC", "Sénégal", "Côte d'Ivoire", "Mali", "Togo", "Bénin", "Guinée", "Burkina Faso", "Niger", "Tchad", "Kenya", "Rwanda", "Madagascar", "Autre Pays"];

  const categories = ["Toutes", "Restaurant", "Beauté", "Informatique", "Transport", "Alimentation", "Services", "Mode", "Santé", "Boutique"];
  const filtrees = entreprises.filter((e) => {
    const okCat = categorie === "Toutes" || e.categorie === categorie;
    const okRech = e.nom.toLowerCase().includes(recherche.toLowerCase()) || e.description.toLowerCase().includes(recherche.toLowerCase()) || e.ville.toLowerCase().includes(recherche.toLowerCase()) || (e.pays || "").toLowerCase().includes(recherche.toLowerCase());
    return okCat && okRech;
  });

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <h1 style={{ margin: "0" }}>🏢 Entreprises</h1>
      <p style={{ color: "#666" }}>{entreprises.length === 0 ? "Aucune entreprise. Sois la première en Afrique !" : `${entreprises.length} vraie(s) entreprise(s) en Afrique !`}</p>

      <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px" }}>
        <h3 style={{ margin: "0" }}>🌍 Tu es où en Afrique ?</h3>
        <p style={{ margin: "10px 0 0", lineHeight: "1.7", fontSize: "14px" }}>
          Gabon, Cameroun, Sénégal, Côte d'Ivoire, Mali, Kenya...<br />
          <b>TOUT LE MONDE peut s'inscrire !</b><br />
          Choisis ton pays, écris ta ville, mets ta photo !
        </p>
      </div>

      <button onClick={() => setShowCreer(true)} style={{ background: "#00C853", color: "white", padding: "16px", border: "none", borderRadius: "12px", fontWeight: "bold", width: "100%", fontSize: "16px", marginTop: "15px" }}>➕ INSCRIRE MON ENTREPRISE - Gratuit !</button>

      {entreprises.length > 0 && (
        <>
          <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="🔍 Cherche : Dakar, Douala, Abidjan..." style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid #ddd", marginTop: "15px", boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: "8px", overflowX: "auto", marginTop: "12px", paddingBottom: "5px" }}>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategorie(c)} style={{ background: categorie === c ? "#111" : "#eee", color: categorie === c ? "white" : "black", padding: "10px 14px", border: "none", borderRadius: "20px", fontWeight: "bold", whiteSpace: "nowrap", fontSize: "13px" }}>{c}</button>
            ))}
          </div>
        </>
      )}

      {/* POPUP */}
      {showCreer && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", width: "100%", maxWidth: "400px", maxHeight: "90vh", overflowY: "auto" }}>
            <h2 style={{ margin: "0" }}>🏢 Inscrire mon entreprise</h2>
            <p style={{ color: "#666", fontSize: "13px" }}>🌍 Pour toute l'Afrique - Gratuit !</p>

            <p style={{ fontWeight: "bold", margin: "15px 0 5px" }}>📸 Photo de ton entreprise :</p>
            {photo ? (
              <div style={{ textAlign: "center" }}>
                <img src={photo} alt="Aperçu" style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "12px" }} />
                <button onClick={() => setPhoto("")} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "8px 12px", borderRadius: "8px", marginTop: "8px", fontWeight: "bold" }}>🗑️ Changer la photo</button>
              </div>
            ) : (
              <label style={{ display: "block", background: "#f5f5f5", border: "2px dashed #ccc", padding: "25px", borderRadius: "12px", textAlign: "center", cursor: "pointer" }}>
                <p style={{ fontSize: "40px", margin: "0" }}>📸</p>
                <p style={{ margin: "5px 0 0", fontWeight: "bold" }}>Clique ici pour mettre une photo</p>
                <input type="file" accept="image/*" onChange={choisirPhoto} style={{ display: "none" }} />
              </label>
            )}

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Ton nom (le patron) :</p>
            <input value={nomPatron} onChange={(e) => setNomPatron(e.target.value)} placeholder="Ex : Viviane" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Nom de ton entreprise :</p>
            <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex : Boutique Viviane" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Catégorie :</p>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {["Restaurant", "Beauté", "Informatique", "Transport", "Alimentation", "Services", "Mode", "Santé", "Boutique"].map((c) => (
                <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? "#111" : "#eee", color: cat === c ? "white" : "black", padding: "8px 12px", border: "none", borderRadius: "20px", fontWeight: "bold", fontSize: "12px" }}>{c}</button>
              ))}
            </div>

            {/* 🌍 PAYS - TOUTE L'AFRIQUE */}
            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>🌍 Ton pays :</p>
            <select value={pays} onChange={(e) => setPays(e.target.value)} style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "15px" }}>
              {PAYS.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>

            {/* 🏙️ VILLE - ON ÉCRIT, PAS DE BOUTONS ! */}
            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>🏙️ Ta ville (écris-la) :</p>
            <input value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Ex : Douala, Dakar, Abidjan, Nairobi, Kinshasa..." style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />
            <p style={{ fontSize: "12px", color: "#666", margin: "3px 0 0" }}>Écris n'importe quelle ville ! Toutes les villes d'Afrique sont acceptées !</p>

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Décris ce que tu vends :</p>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Ex : Je vends des robes..." rows={3} style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Ton WhatsApp :</p>
            <input value={tel} onChange={(e) => setTel(e.target.value)} placeholder="Ex : +237..., +221..., +225..." style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />

            <p style={{ fontWeight: "bold", margin: "12px 0 5px" }}>Ton prix :</p>
            <input value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Ex : À partir de 5.000 F" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />

            <button onClick={creerEntreprise} style={{ background: "#00C853", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "15px" }}>✅ INSCRIRE MON ENTREPRISE</button>
            <button onClick={() => setShowCreer(false)} style={{ background: "#eee", padding: "12px", border: "none", borderRadius: "10px", width: "100%", marginTop: "8px" }}>❌ Annuler</button>
          </div>
        </div>
      )}

      {/* DETAIL */}
      {selected && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "20px 20px 0 0", width: "100%", maxWidth: "600px", maxHeight: "85vh", overflowY: "auto" }}>
            {selected.photo ? <img src={selected.photo} alt={selected.nom} style={{ width: "100%", height: "220px", objectFit: "cover", borderRadius: "15px" }} /> : <p style={{ fontSize: "50px", margin: "0" }}>{selected.emoji}</p>}
            <h2 style={{ margin: "10px 0 0" }}>{selected.nom}</h2>
            <p style={{ color: "#666", margin: "5px 0" }}>{selected.drapeau} {selected.ville}, {selected.pays} • 👤 {selected.nomPatron}</p>
            <p style={{ background: "#E8F5E9", padding: "10px", borderRadius: "10px", fontWeight: "bold" }}>{selected.prix} • {selected.categorie}</p>
            <p style={{ lineHeight: "1.6" }}>{selected.description}</p>
            <a href={`https://wa.me/${selected.telephone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Bonjour ${selected.nom}, je viens de AFRICA LINK !`)}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "15px", borderRadius: "12px", fontWeight: "bold", display: "block", textAlign: "center", textDecoration: "none", marginTop: "15px" }}>💬 CONTACTER SUR WHATSAPP</a>
            <button onClick={() => setSelected(null)} style={{ background: "#eee", padding: "12px", border: "none", borderRadius: "10px", width: "100%", marginTop: "8px" }}>❌ Fermer</button>
          </div>
        </div>
      )}

      {entreprises.length === 0 ? (
        <div style={{ background: "#f9f9f9", padding: "30px 20px", borderRadius: "15px", textAlign: "center", marginTop: "20px", border: "2px dashed #ccc" }}>
          <p style={{ fontSize: "50px", margin: "0" }}>🌍</p>
          <h3>Aucune entreprise pour le moment !</h3>
          <p style={{ color: "#666" }}>Que tu sois au Gabon, Cameroun, Sénégal, Côte d'Ivoire, Mali, Kenya...<br />Sois la première !</p>
        </div>
      ) : (
        <>
          <h2 style={{ marginTop: "20px" }}>Vraies entreprises ({filtrees.length})</h2>
          {filtrees.map((e: any, i: number) => (
            <div key={i} style={{ background: "white", border: "1px solid #eee", borderRadius: "15px", marginTop: "10px", overflow: "hidden" }}>
              <div onClick={() => setSelected(e)} style={{ cursor: "pointer" }}>
                {e.photo ? <img src={e.photo} alt={e.nom} style={{ width: "100%", height: "180px", objectFit: "cover" }} /> : <div style={{ background: "#f5f5f5", height: "100px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "50px" }}>{e.emoji}</div>}
                <div style={{ padding: "15px" }}>
                  <p style={{ margin: "0", fontWeight: "bold", fontSize: "16px" }}>{e.nom}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "13px", color: "#666" }}>{e.drapeau} {e.ville}, {e.pays} • 👤 {e.nomPatron} • {e.categorie}</p>
                  <p style={{ margin: "5px 0 0", fontSize: "13px" }}>{e.description}</p>
                  <p style={{ margin: "5px 0 0", fontWeight: "bold", fontSize: "13px", color: "#00C853" }}>{e.prix}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", padding: "0 15px 15px" }}>
                <a href={`https://wa.me/${e.telephone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Bonjour ${e.nom}, je viens de AFRICA LINK !`)}`} target="_blank" style={{ flex: 1, background: "#25D366", color: "white", padding: "10px", borderRadius: "10px", fontWeight: "bold", textAlign: "center", textDecoration: "none", fontSize: "13px" }}>💬 WhatsApp</a>
                <button onClick={() => supprimerEntreprise(i)} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "10px", borderRadius: "10px", fontWeight: "bold", fontSize: "13px" }}>🗑️ Supprimer</button>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}