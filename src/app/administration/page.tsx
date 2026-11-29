"use client";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const [connecte, setConnecte] = useState(false);
  const [code, setCode] = useState("");
  const [onglet, setOnglet] = useState("Tableau");
  const [entreprises, setEntreprises] = useState<any[]>([]);
  const [retraits, setRetraits] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filleuls, setFilleuls] = useState<any[]>([]);
  const [missions, setMissions] = useState<any[]>([]);

  useEffect(() => {
    setEntreprises(JSON.parse(localStorage.getItem("mes_entreprises") || "[]"));
    setRetraits(JSON.parse(localStorage.getItem("demandes_retrait") || "[]"));
    setTransactions(JSON.parse(localStorage.getItem("portefeuille_transactions") || "[]"));
    setFilleuls(JSON.parse(localStorage.getItem("mes_filleuls") || "[]"));
    setMissions(JSON.parse(localStorage.getItem("mes_missions") || "[]"));
  }, []);

  function seConnecter() {
    // TON CODE SECRET DE PATRON
    if (code === "VIVIANE2026") {
      setConnecte(true);
    } else {
      alert("❌ Mauvais code ! Seule la patronne peut entrer !");
    }
  }

  function validerRetrait(index: number) {
    const maj = retraits.map((r, i) => i === index ? { ...r, statut: "✅ Payé" } : r);
    localStorage.setItem("demandes_retrait", JSON.stringify(maj));
    setRetraits(maj);
    alert("✅ Tu as validé ! N'oublie pas d'envoyer l'argent sur son numéro !");
  }

  function supprimerEntreprise(index: number) {
    if (!confirm("Supprimer cette entreprise ?")) return;
    const reste = entreprises.filter((_, i) => i !== index);
    localStorage.setItem("mes_entreprises", JSON.stringify(reste));
    setEntreprises(reste);
  }

  function supprimerRetrait(index: number) {
    if (!confirm("Supprimer cette demande ?")) return;
    const reste = retraits.filter((_, i) => i !== index);
    localStorage.setItem("demandes_retrait", JSON.stringify(reste));
    setRetraits(reste);
  }

  // CALCULS
  const totalRetraitsEnAttente = retraits.filter((r: any) => r.statut !== "✅ Payé").reduce((s: number, r: any) => s + (r.montant || 0), 0);
  const totalRetraitsPayes = retraits.filter((r: any) => r.statut === "✅ Payé").reduce((s: number, r: any) => s + (r.montant || 0), 0);
  const totalGainsAffiliation = filleuls.reduce((s: number, f: any) => s + (f.maPart || 0), 0);

  // Si pas connecté, on demande le code
  if (!connecte) {
    return (
      <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto", textAlign: "center", paddingTop: "60px" }}>
        <p style={{ fontSize: "60px", margin: "0" }}>🔒</p>
        <h1>Administration</h1>
        <p style={{ color: "#666" }}>Seule la patronne peut entrer ici !<br />Mets ton code secret :</p>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code secret..." type="password" style={{ width: "100%", padding: "15px", borderRadius: "12px", border: "2px solid #111", boxSizing: "border-box", textAlign: "center", fontSize: "16px" }} />
        <button onClick={seConnecter} style={{ background: "#111", color: "white", padding: "15px", border: "none", borderRadius: "12px", fontWeight: "bold", width: "100%", marginTop: "12px", fontSize: "16px" }}>🔓 ENTRER</button>
        <p style={{ background: "#FFF3E0", padding: "12px", borderRadius: "10px", fontSize: "13px" }}>💡 <b>Pour tester :</b><br />Ton code secret est :<br /><b style={{ fontSize: "18px" }}>VIVIANE2026</b><br />Tu pourras le changer plus tard !</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto", paddingBottom: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: "0" }}>👑 Administration</h1>
          <p style={{ color: "#666", margin: "5px 0 0" }}>Bonjour Patronne Viviane ! Voici tout ton business !</p>
        </div>
        <button onClick={() => setConnecte(false)} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "10px 14px", borderRadius: "10px", fontWeight: "bold" }}>🔒 Quitter</button>
      </div>

      {/* TABLEAU DE BORD */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "15px" }}>
        <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>🏢 Entreprises inscrites</p>
          <p style={{ margin: "5px 0 0", fontSize: "28px", fontWeight: "bold" }}>{entreprises.length}</p>
        </div>
        <div style={{ background: "#FFF3E0", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>⏳ Retraits en attente</p>
          <p style={{ margin: "5px 0 0", fontSize: "22px", fontWeight: "bold", color: "#E65100" }}>{totalRetraitsEnAttente.toLocaleString()} F</p>
          <p style={{ margin: "0", fontSize: "12px" }}>{retraits.filter((r: any) => r.statut !== "✅ Payé").length} demande(s)</p>
        </div>
        <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>✅ Retraits payés</p>
          <p style={{ margin: "5px 0 0", fontSize: "22px", fontWeight: "bold", color: "#1565C0" }}>{totalRetraitsPayes.toLocaleString()} F</p>
        </div>
        <div style={{ background: "#F3E5F5", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>👥 Filleuls / Gains Affiliation</p>
          <p style={{ margin: "5px 0 0", fontSize: "22px", fontWeight: "bold", color: "#7B1FA2" }}>{totalGainsAffiliation.toLocaleString()} F</p>
          <p style={{ margin: "0", fontSize: "12px" }}>{filleuls.length} filleul(s)</p>
        </div>
      </div>

      {/* ONGLETS */}
      <div style={{ display: "flex", gap: "8px", marginTop: "20px", overflowX: "auto", paddingBottom: "5px" }}>
        {["Tableau", "💸 Retraits", "🏢 Entreprises", "💳 Transactions"].map((o) => (
          <button key={o} onClick={() => setOnglet(o)} style={{ background: onglet === o ? "#111" : "#eee", color: onglet === o ? "white" : "black", padding: "10px 14px", border: "none", borderRadius: "20px", fontWeight: "bold", whiteSpace: "nowrap" }}>{o}</button>
        ))}
      </div>

      {/* TABLEAU */}
      {onglet === "Tableau" && (
        <div style={{ marginTop: "15px" }}>
          <h3>🚨 Ce que tu dois faire MAINTENANT :</h3>
          {retraits.filter((r: any) => r.statut !== "✅ Payé").length === 0 ? (
            <div style={{ background: "#E8F5E9", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ fontSize: "30px", margin: "0" }}>🎉</p>
              <p><b>Aucun retrait en attente !</b><br />Tout le monde a été payé !</p>
            </div>
          ) : (
            retraits.filter((r: any) => r.statut !== "✅ Payé").map((r: any, i: number) => (
              <div key={i} style={{ background: "#FFF3E0", border: "2px solid #FF9800", padding: "15px", borderRadius: "12px", marginTop: "10px" }}>
                <p style={{ margin: "0", fontWeight: "bold", fontSize: "16px" }}>🚨 {r.nom} veut retirer {r.montant} FCFA</p>
                <p style={{ margin: "5px 0 0" }}>📱 Via : {r.methode} - {r.numero}</p>
                <p style={{ margin: "3px 0 0", fontSize: "13px", color: "#666" }}>📅 {r.date}</p>
                <p style={{ margin: "8px 0 0", background: "white", padding: "10px", borderRadius: "8px", fontSize: "13px" }}>👉 <b>Action :</b> Ouvre ton {r.methode}, envoie {r.montant} F à {r.numero}, puis clique sur VALIDER !</p>
              </div>
            ))
          )}
          <h3 style={{ marginTop: "20px" }}>📊 Dernières entreprises :</h3>
          {entreprises.length === 0 && <p>Aucune entreprise pour le moment.</p>}
          {entreprises.slice(0, 3).map((e: any, i: number) => (
            <div key={i} style={{ display: "flex", gap: "10px", alignItems: "center", background: "white", border: "1px solid #eee", padding: "12px", borderRadius: "10px", marginTop: "8px" }}>
              {e.photo ? <img src={e.photo} alt={e.nom} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "10px" }} /> : <p style={{ fontSize: "30px", margin: "0" }}>{e.emoji}</p>}
              <div>
                <p style={{ margin: "0", fontWeight: "bold" }}>{e.nom}</p>
                <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>{e.drapeau} {e.ville}, {e.pays} • {e.nomPatron} • {e.telephone}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RETRAITS */}
      {onglet === "💸 Retraits" && (
        <div style={{ marginTop: "15px" }}>
          <h3>💸 Toutes les demandes de retrait ({retraits.length})</h3>
          {retraits.length === 0 && <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "12px", textAlign: "center" }}><p>Aucune demande de retrait pour le moment !</p></div>}
          {retraits.map((r: any, i: number) => (
            <div key={i} style={{ background: r.statut === "✅ Payé" ? "#E8F5E9" : "#FFF3E0", border: "1px solid #ddd", padding: "15px", borderRadius: "12px", marginTop: "10px" }}>
              <p style={{ margin: "0", fontWeight: "bold" }}>{r.nom} - {r.montant} FCFA - {r.statut}</p>
              <p style={{ margin: "5px 0 0", fontSize: "14px" }}>📱 {r.methode} : {r.numero}</p>
              <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>📅 {r.date}</p>
              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                {r.statut !== "✅ Payé" && <button onClick={() => validerRetrait(i)} style={{ flex: 1, background: "#00C853", color: "white", padding: "12px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>✅ J'AI PAYÉ - VALIDER</button>}
                <button onClick={() => supprimerRetrait(i)} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold" }}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ENTREPRISES */}
      {onglet === "🏢 Entreprises" && (
        <div style={{ marginTop: "15px" }}>
          <h3>🏢 Toutes les entreprises ({entreprises.length})</h3>
          {entreprises.length === 0 && <p>Aucune entreprise inscrite !</p>}
          {entreprises.map((e: any, i: number) => (
            <div key={i} style={{ background: "white", border: "1px solid #eee", padding: "15px", borderRadius: "12px", marginTop: "10px" }}>
              <div style={{ display: "flex", gap: "10px" }}>
                {e.photo ? <img src={e.photo} alt={e.nom} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "10px" }} /> : <p style={{ fontSize: "35px", margin: "0" }}>{e.emoji}</p>}
                <div style={{ flex: 1 }}>
                  <p style={{ margin: "0", fontWeight: "bold" }}>{e.nom}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "13px", color: "#666" }}>{e.drapeau} {e.ville}, {e.pays} • 👤 {e.nomPatron}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "13px" }}>{e.description}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "13px" }}>📞 {e.telephone} • 💰 {e.prix}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                <a href={`https://wa.me/${e.telephone.replace(/[^0-9]/g, "")}`} target="_blank" style={{ flex: 1, background: "#25D366", color: "white", padding: "10px", borderRadius: "10px", fontWeight: "bold", textAlign: "center", textDecoration: "none" }}>💬 WhatsApp</a>
                <button onClick={() => supprimerEntreprise(i)} style={{ background: "#FFEBEE", color: "red", border: "none", padding: "10px 14px", borderRadius: "10px", fontWeight: "bold" }}>🗑️ Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TRANSACTIONS */}
      {onglet === "💳 Transactions" && (
        <div style={{ marginTop: "15px" }}>
          <h3>💳 Toutes les transactions ({transactions.length})</h3>
          {transactions.length === 0 && <p>Aucune transaction !</p>}
          {transactions.map((t: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", background: "white", border: "1px solid #eee", padding: "12px", borderRadius: "10px", marginTop: "8px" }}>
              <div>
                <p style={{ margin: "0", fontWeight: "bold", fontSize: "14px" }}>{t.titre}</p>
                <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>{t.date} • {t.methode}</p>
              </div>
              <p style={{ margin: "0", fontWeight: "bold", color: t.type === "gain" || t.type === "recharge" ? "#00C853" : "#D32F2F" }}>{t.type === "gain" || t.type === "recharge" ? "+" : "-"}{t.montant} F</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}