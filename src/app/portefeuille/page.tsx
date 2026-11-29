"use client";
import { useState, useEffect } from "react";

export default function PortefeuillePage() {
  const [solde, setSolde] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [showRecharger, setShowRecharger] = useState(false);
  const [showRetirer, setShowRetirer] = useState(false);
  const [montant, setMontant] = useState("");
  const [methode, setMethode] = useState("Airtel Money");
  const [numero, setNumero] = useState("");
  const [nom, setNom] = useState("");

  useEffect(() => {
    // On charge tout
    const savedTrans = JSON.parse(localStorage.getItem("portefeuille_transactions") || "[]");
    setTransactions(savedTrans);
    const savedNom = localStorage.getItem("mon_nom_affiliation") || "";
    const savedTel = localStorage.getItem("mon_tel_affiliation") || "";
    setNom(savedNom);
    setNumero(savedTel);

    // Si c'est la première fois, on met des exemples
    if (savedTrans.length === 0) {
      const exemples = [
        { type: "gain", titre: "🎉 Bonus d'inscription", montant: 1000, date: new Date().toLocaleString(), methode: "Bonus" },
        { type: "gain", titre: "👥 Affiliation - Paul a gagné 10000 F (10%)", montant: 1000, date: new Date().toLocaleString(), methode: "Affiliation" },
      ];
      localStorage.setItem("portefeuille_transactions", JSON.stringify(exemples));
      setTransactions(exemples);
    }
  }, []);

  // Calcul du solde : Gains - Retraits
  useEffect(() => {
    let total = 0;
    transactions.forEach((t: any) => {
      if (t.type === "gain" || t.type === "recharge") total += t.montant;
      if (t.type === "retrait" || t.type === "depense") total -= t.montant;
    });
    setSolde(total);
  }, [transactions]);

  function ajouterTransaction(t: any) {
    const maj = [t, ...transactions];
    localStorage.setItem("portefeuille_transactions", JSON.stringify(maj));
    setTransactions(maj);
  }

  function recharger() {
    if (!montant) { alert("Mets un montant !"); return; }
    if (!numero) { alert("Mets ton numéro !"); return; }
    const m = parseInt(montant);
    ajouterTransaction({ type: "recharge", titre: `💳 Recharge via ${methode}`, montant: m, date: new Date().toLocaleString(), methode: methode, numero: numero });
    setShowRecharger(false);
    setMontant("");
    alert(`✅ Recharge de ${m} FCFA demandée !\n\nTu vas recevoir un message sur ${numero} pour valider avec ton code ${methode} !`);
  }

  function retirer() {
    if (!montant) { alert("Mets un montant !"); return; }
    const m = parseInt(montant);
    if (m > solde) { alert(`Tu n'as que ${solde} FCFA ! Tu ne peux pas retirer ${m} FCFA !`); return; }
    if (!numero) { alert("Mets ton numéro !"); return; }
    ajouterTransaction({ type: "retrait", titre: `💸 Retrait via ${methode}`, montant: m, date: new Date().toLocaleString(), methode: methode, numero: numero, statut: "En attente" });
    setShowRetirer(false);
    setMontant("");
    alert(`✅ Demande de retrait de ${m} FCFA envoyée !\n\n📱 Via : ${methode}\n📞 Numéro : ${numero}\n\nLe patron va t'envoyer l'argent !`);
  }

  const totalGains = transactions.filter((t: any) => t.type === "gain" || t.type === "recharge").reduce((s: number, t: any) => s + t.montant, 0);
  const totalRetraits = transactions.filter((t: any) => t.type === "retrait" || t.type === "depense").reduce((s: number, t: any) => s + t.montant, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <h1 style={{ margin: "0" }}>💳 Mon Portefeuille</h1>
      <p style={{ color: "#666" }}>Bonjour {nom || "Viviane"} ! Voici ton argent !</p>

      {/* SOLDE */}
      <div style={{ background: "#111", color: "white", padding: "25px", borderRadius: "20px", marginTop: "15px", textAlign: "center" }}>
        <p style={{ margin: "0", color: "#aaa", fontSize: "13px" }}>TON SOLDE TOTAL</p>
        <p style={{ margin: "5px 0", fontSize: "42px", fontWeight: "bold", color: "#00C853" }}>{solde.toLocaleString()} <span style={{ fontSize: "18px" }}>FCFA</span></p>
        <p style={{ margin: "0", fontSize: "13px", color: "#aaa" }}>📱 {numero || "+24177148484"}</p>
        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button onClick={() => setShowRecharger(true)} style={{ flex: 1, background: "#00C853", color: "white", padding: "14px", border: "none", borderRadius: "12px", fontWeight: "bold", fontSize: "15px" }}>➕ RECHARGER</button>
          <button onClick={() => setShowRetirer(true)} style={{ flex: 1, background: "white", color: "black", padding: "14px", border: "none", borderRadius: "12px", fontWeight: "bold", fontSize: "15px" }}>💸 RETIRER</button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
        <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>📈 Total Gagné</p>
          <p style={{ margin: "5px 0 0", fontSize: "20px", fontWeight: "bold", color: "#00C853" }}>+{totalGains.toLocaleString()} F</p>
        </div>
        <div style={{ background: "#FFEBEE", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>📉 Total Retiré</p>
          <p style={{ margin: "5px 0 0", fontSize: "20px", fontWeight: "bold", color: "#D32F2F" }}>-{totalRetraits.toLocaleString()} F</p>
        </div>
      </div>

      {/* COMMENT CA MARCHE */}
      <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
        <h3 style={{ margin: "0" }}>💡 Comment ça marche ?</h3>
        <p style={{ margin: "10px 0 0", lineHeight: "1.7", fontSize: "14px" }}>
          <b>RECHARGER :</b> Tu mets de l'argent dans ton portefeuille pour acheter, payer une mission, etc.<br />
          <b>RETIRER :</b> Tu envoies ton argent vers ton Airtel Money / MTN MoMo / Banque<br />
          <b>GAINS :</b> Tes missions + Affiliation arrivent ici automatiquement !
        </p>
      </div>

      {/* POPUP RECHARGER */}
      {showRecharger && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", width: "100%", maxWidth: "400px" }}>
            <h2 style={{ margin: "0" }}>➕ Recharger</h2>
            <p>Combien tu veux mettre ?</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {[1000, 5000, 10000, 50000].map((v) => (
                <button key={v} onClick={() => setMontant(v.toString())} style={{ background: montant === v.toString() ? "#00C853" : "#eee", color: montant === v.toString() ? "white" : "black", padding: "10px 15px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>{v.toLocaleString()} F</button>
              ))}
            </div>
            <input value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="Montant ex : 5000" inputMode="numeric" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", marginTop: "12px", boxSizing: "border-box" }} />
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>Via :</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["Airtel Money", "MTN MoMo", "Orange Money", "M-Pesa"].map((m) => (
                <button key={m} onClick={() => setMethode(m)} style={{ background: methode === m ? "#111" : "#eee", color: methode === m ? "white" : "black", padding: "10px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "13px" }}>{m}</button>
              ))}
            </div>
            <input value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Ton numéro ex : +241..." style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", marginTop: "12px", boxSizing: "border-box" }} />
            <button onClick={recharger} style={{ background: "#00C853", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "12px" }}>✅ CONFIRMER RECHARGE {montant || 0} F</button>
            <button onClick={() => setShowRecharger(false)} style={{ background: "#eee", padding: "12px", border: "none", borderRadius: "10px", width: "100%", marginTop: "8px" }}>❌ Annuler</button>
          </div>
        </div>
      )}

      {/* POPUP RETIRER */}
      {showRetirer && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "15px", width: "100%", maxWidth: "400px" }}>
            <h2 style={{ margin: "0" }}>💸 Retirer</h2>
            <p>Solde disponible : <b>{solde.toLocaleString()} FCFA</b></p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {[1000, 5000, 10000, solde].map((v, i) => (
                <button key={i} onClick={() => setMontant(v.toString())} style={{ background: "#eee", padding: "10px 15px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>{i === 3 ? "TOUT" : v.toLocaleString() + " F"}</button>
              ))}
            </div>
            <input value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="Montant ex : 5000" inputMode="numeric" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", marginTop: "12px", boxSizing: "border-box" }} />
            <p style={{ fontWeight: "bold", marginBottom: "5px" }}>Recevoir via :</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { nom: "Airtel Money", emoji: "🔴" },
                { nom: "MTN MoMo", emoji: "🟡" },
                { nom: "Orange Money", emoji: "🟠" },
                { nom: "M-Pesa", emoji: "🟢" },
                { nom: "Virement Bancaire", emoji: "🏦" },
                { nom: "En Espèces", emoji: "💵" },
              ].map((m) => (
                <button key={m.nom} onClick={() => setMethode(m.nom)} style={{ padding: "12px", borderRadius: "10px", border: methode === m.nom ? "2px solid #00C853" : "1px solid #ddd", background: methode === m.nom ? "#E8F5E9" : "white", textAlign: "left", fontWeight: "bold" }}>{m.emoji} {m.nom} {methode === m.nom ? "✅" : ""}</button>
              ))}
            </div>
            <input value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Ton numéro ex : +241..." style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", marginTop: "12px", boxSizing: "border-box" }} />
            <button onClick={retirer} style={{ background: "#111", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "12px" }}>✅ CONFIRMER RETRAIT {montant || 0} F via {methode}</button>
            <button onClick={() => setShowRetirer(false)} style={{ background: "#eee", padding: "12px", border: "none", borderRadius: "10px", width: "100%", marginTop: "8px" }}>❌ Annuler</button>
          </div>
        </div>
      )}

      {/* HISTORIQUE */}
      <h2 style={{ marginTop: "20px" }}>📜 Historique ({transactions.length})</h2>
      {transactions.length === 0 && <p>Aucune transaction !</p>}
      {transactions.map((t: any, i: number) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", border: "1px solid #eee", padding: "12px", borderRadius: "10px", marginTop: "8px" }}>
          <div>
            <p style={{ margin: "0", fontWeight: "bold", fontSize: "14px" }}>{t.titre}</p>
            <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>📅 {t.date} {t.methode ? `• ${t.methode}` : ""} {t.statut ? `• ${t.statut}` : ""}</p>
          </div>
          <p style={{ margin: "0", fontWeight: "bold", color: t.type === "gain" || t.type === "recharge" ? "#00C853" : "#D32F2F", fontSize: "15px" }}>{t.type === "gain" || t.type === "recharge" ? "+" : "-"}{t.montant.toLocaleString()} F</p>
        </div>
      ))}
    </div>
  );
}