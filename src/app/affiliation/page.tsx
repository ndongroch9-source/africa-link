"use client";

import { useEffect, useState } from "react";

export default function Affiliation() {
  const [filleuls, setFilleuls] = useState<any[]>([]);
  const [nomFilleul, setNomFilleul] = useState("");
  const [montantFilleul, setMontantFilleul] = useState("");
  const [nomParrain, setNomParrain] = useState("");
  const [codeParrain, setCodeParrain] = useState("");
  const [copie, setCopie] = useState(false);
  const [copieLien, setCopieLien] = useState(false);
  const [totalRetire, setTotalRetire] = useState(0);
  const [lien, setLien] = useState("");

  useEffect(() => {
    const code = localStorage.getItem("affiliation_code");
    if (!code) {
      const nouveauCode = "AFR-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      localStorage.setItem("affiliation_code", nouveauCode);
      setCodeParrain(nouveauCode);
    } else {
      setCodeParrain(code);
    }

    const nom = localStorage.getItem("affiliation_nom");
    if (nom) setNomParrain(nom);

    const retire = parseInt(localStorage.getItem("affiliation_retire") || "0");
    setTotalRetire(retire);

    const savedFilleuls = localStorage.getItem("affiliation_filleuls");
    if (savedFilleuls) {
      try {
        setFilleuls(JSON.parse(savedFilleuls));
      } catch {}
    }

    setLien(window.location.origin + "/inscription?parrain=" + (code || ""));
  }, []);

  useEffect(() => {
    localStorage.setItem("affiliation_filleuls", JSON.stringify(filleuls));
  }, [filleuls]);

  const totalGagneParFilleuls = filleuls.reduce((acc, f) => acc + (Number(f.montant) || 0), 0);
  const totalGagne = Math.floor(totalGagneParFilleuls * 0.10);
  const solde = totalGagne - totalRetire;

  const ajouterGain = () => {
    if (!nomFilleul || !montantFilleul) return;
    const nouveau = {
      id: Date.now(),
      nom: nomFilleul,
      montant: Number(montantFilleul),
      date: new Date().toLocaleDateString(),
    };
    setFilleuls([...filleuls, nouveau]);
    setNomFilleul("");
    setMontantFilleul("");
  };

  const retirerGains = () => {
    if (solde <= 0) return;
    const nouveauRetire = totalRetire + solde;
    setTotalRetire(nouveauRetire);
    localStorage.setItem("affiliation_retire", nouveauRetire.toString());
    alert("Retrait de " + solde + " FCFA demandé !");
  };

  const copierCode = () => {
    navigator.clipboard.writeText(codeParrain);
    setCopie(true);
    setTimeout(() => setCopie(false), 2000);
  };

  const copierLien = () => {
    navigator.clipboard.writeText(lien);
    setCopieLien(true);
    setTimeout(() => setCopieLien(false), 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa", padding: "20px", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <a href="/" style={{ textDecoration: "none", color: "#333" }}>← Retour</a>
        <h1 style={{ textAlign: "center" }}>💰 Programme d'Affiliation</h1>
        <p style={{ textAlign: "center", color: "#666" }}>Gagnez 10% sur chaque filleul !</p>

        <div style={{ background: "white", padding: "20px", borderRadius: "15px", marginTop: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <h3>Votre code parrain</h3>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <input value={codeParrain} readOnly style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontWeight: "bold", textAlign: "center" }} />
            <button onClick={copierCode} style={{ padding: "12px 20px", background: "#007bff", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
              {copie ? "Copié !" : "Copier"}
            </button>
          </div>
          <p style={{ fontSize: "13px", color: "#888", marginTop: "10px", wordBreak: "break-all" }}>Lien : {lien}</p>
          <button onClick={copierLien} style={{ width: "100%", padding: "12px", background: "#28a745", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", marginTop: "5px" }}>
            {copieLien ? "Lien copié !" : "Copier mon lien de parrainage"}
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "15px", marginTop: "20px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{filleuls.length}</div>
            <div style={{ color: "#666", fontSize: "13px" }}>Filleuls</div>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: "bold", color: "#28a745" }}>{totalGagne} FCFA</div>
            <div style={{ color: "#666", fontSize: "13px" }}>Total gagné</div>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: "bold", color: "#007bff" }}>{solde} FCFA</div>
            <div style={{ color: "#666", fontSize: "13px" }}>Solde disponible</div>
          </div>
        </div>

        <div style={{ background: "white", padding: "20px", borderRadius: "15px", marginTop: "20px" }}>
          <h3>Ajouter un gain de filleul (test)</h3>
          <input value={nomFilleul} onChange={(e) => setNomFilleul(e.target.value)} placeholder="Nom du filleul" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "10px", boxSizing: "border-box" }} />
          <input value={montantFilleul} onChange={(e) => setMontantFilleul(e.target.value)} placeholder="Montant investi (FCFA)" type="number" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", marginTop: "10px", boxSizing: "border-box" }} />
          <button onClick={ajouterGain} style={{ width: "100%", padding: "12px", background: "#ff6b00", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", marginTop: "10px", fontWeight: "bold" }}>
            Ajouter
          </button>
        </div>

        <div style={{ background: "white", padding: "20px", borderRadius: "15px", marginTop: "20px" }}>
          <h3>Mes filleuls ({filleuls.length})</h3>
          {filleuls.length === 0 ? (
            <p style={{ color: "#888" }}>Aucun filleul pour le moment. Partagez votre lien !</p>
          ) : (
            filleuls.map((f) => (
              <div key={f.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #eee" }}>
                <span>{f.nom} - {f.date}</span>
                <b>{f.montant} FCFA</b>
              </div>
            ))
          )}
          <button onClick={retirerGains} disabled={solde <= 0} style={{ width: "100%", padding: "14px", background: solde > 0 ? "#28a745" : "#ccc", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", marginTop: "15px", fontWeight: "bold" }}>
            Retirer {solde} FCFA
          </button>
        </div>
      </div>
    </div>
  );
}
