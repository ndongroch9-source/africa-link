"use client";
import { useState, useEffect } from "react";

export default function AffiliationPage() {
  const [monNom, setMonNom] = useState("");
  const [monCode, setMonCode] = useState("");
  const [monTelephone, setMonTelephone] = useState("");
  const [filleuls, setFilleuls] = useState<any[]>([]);
  const [nomFilleul, setNomFilleul] = useState("");
  const [gainFilleul, setGainFilleul] = useState("");

  // RETRAIT
  const [showRetrait, setShowRetrait] = useState(false);
  const [methode, setMethode] = useState("Airtel Money");
  const [numeroRetrait, setNumeroRetrait] = useState("");
  const [demandes, setDemandes] = useState<any[]>([]);

  useEffect(() => {
    let code = localStorage.getItem("mon_code_affiliation");
    let nom = localStorage.getItem("mon_nom_affiliation");
    let tel = localStorage.getItem("mon_tel_affiliation");
    if (nom) setMonNom(nom);
    if (tel) setMonTelephone(tel);
    if (code) setMonCode(code);
    setFilleuls(JSON.parse(localStorage.getItem("mes_filleuls") || "[]"));
    setDemandes(JSON.parse(localStorage.getItem("demandes_retrait") || "[]"));
    if (tel) setNumeroRetrait(tel);
  }, []);

  function creerMonCode() {
    if (!monNom) { alert("Mets ton nom d'abord !"); return; }
    if (!monTelephone) { alert("Mets ton téléphone !"); return; }
    const base = monNom.toUpperCase().replace(/[^A-Z]/g, "").substring(0, 5) || "AFRICA";
    const chiffres = Math.floor(100 + Math.random() * 900);
    const code = base + chiffres;
    setMonCode(code);
    localStorage.setItem("mon_code_affiliation", code);
    localStorage.setItem("mon_nom_affiliation", monNom);
    localStorage.setItem("mon_tel_affiliation", monTelephone);
    setNumeroRetrait(monTelephone);
    alert("🎉 Ton code : " + code);
  }

  function copier(t: string) {
    navigator.clipboard.writeText(t);
    alert("Copié : " + t);
  }

  const totalGagneParFilleuls = filleuls.reduce((sum: number, f: any) => sum + (parseInt(f.gainFilleul) || 0), 0);
  const totalGains = Math.floor(totalGagneParFilleuls * 0.10);
  const totalRetire = parseInt(localStorage.getItem("affiliation_retire") || "0");
  const solde = totalGains - totalRetire;

  const lien = typeof window !== "undefined" ? window.location.origin + "/?ref=" + monCode : "https://africalink.com/?ref=" + monCode;
  const messageWhatsApp = `🔥 Rejoins AFRICA LINK !\n\nMissions, Marketplace, Services, tu peux gagner de l'argent !\n\nUtilise mon code : ${monCode}\n\nInscris-toi ici : ${lien}\n\nC'est gratuit !`;

  function ajouterGain() {
    if (!nomFilleul) { alert("Mets le nom de ton filleul !"); return; }
    if (!gainFilleul) { alert("Mets combien il a gagné !"); return; }
    const gain = parseInt(gainFilleul);
    const maCommission = Math.floor(gain * 0.10);
    const nouveau = { nom: nomFilleul, gainFilleul: gain, maPart: maCommission, date: new Date().toLocaleDateString() };
    const maj = [nouveau, ...filleuls];
    localStorage.setItem("mes_filleuls", JSON.stringify(maj));
    setFilleuls(maj);
    setNomFilleul(""); setGainFilleul("");
    alert(`🎉 ${nomFilleul} a gagné ${gain} F !\nToi tu gagnes 10% = ${maCommission} F !`);
  }

  function demanderRetrait() {
    if (solde <= 0) { alert("Tu n'as rien à retirer !"); return; }
    if (!numeroRetrait) { alert("Mets ton numéro pour recevoir l'argent !"); return; }
    const demande = {
      nom: monNom,
      montant: solde,
      methode: methode,
      numero: numeroRetrait,
      date: new Date().toLocaleString(),
      statut: "En attente"
    };
    const maj = [demande, ...demandes];
    localStorage.setItem("demandes_retrait", JSON.stringify(maj));
    setDemandes(maj);
    // On bloque le solde
    localStorage.setItem("affiliation_retire", (totalRetire + solde).toString());
    setShowRetrait(false);
    alert(`✅ Demande envoyée !\n\n💰 Montant : ${solde} FCFA\n📱 Via : ${methode}\n📞 Numéro : ${numeroRetrait}\n\nLe patron va t'envoyer l'argent sur ce numéro !`);
    window.location.reload();
  }

  function supprimerFilleul(index: number) {
    if (!confirm("Supprimer ?")) return;
    const reste = filleuls.filter((_, i) => i !== index);
    localStorage.setItem("mes_filleuls", JSON.stringify(reste));
    setFilleuls(reste);
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <h1 style={{ margin: "0", fontSize: "26px" }}>👥 Affiliation - 10%</h1>
      <p style={{ color: "#666" }}>Tu gagnes <b>10%</b> de tout ce que tes filleuls gagnent !</p>

      <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
        <h3 style={{ margin: "0" }}>💡 Comment tu gagnes ?</h3>
        <p style={{ margin: "10px 0 0", lineHeight: "1.8" }}>
          <b>1.</b> Tu invites un ami avec ton code<br />
          <b>2.</b> Ton ami gagne <b>10.000 F</b><br />
          <b>3.</b> Toi tu gagnes <b>10% = 1.000 F</b> 🎉<br />
          <b>4.</b> Tu retires via <b>Mobile Money</b> !
        </p>
      </div>

      {!monCode ? (
        <div style={{ border: "2px solid #1565C0", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
          <h2 style={{ margin: "0" }}>➕ Crée ton code</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
            <input value={monNom} onChange={(e) => setMonNom(e.target.value)} placeholder="Ton nom ex : Jean" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
            <input value={monTelephone} onChange={(e) => setMonTelephone(e.target.value)} placeholder="Ton téléphone ex : +241..." style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
            <button onClick={creerMonCode} style={{ background: "#1565C0", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>🎉 CRÉER MON CODE</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ background: "#111", color: "white", padding: "20px", borderRadius: "15px", marginTop: "15px", textAlign: "center" }}>
            <p style={{ margin: "0", color: "#aaa", fontSize: "13px" }}>TON CODE :</p>
            <p style={{ margin: "5px 0", fontSize: "36px", fontWeight: "bold", letterSpacing: "3px", color: "#FFC107" }}>{monCode}</p>
            <p style={{ margin: "0", color: "#aaa", fontSize: "13px" }}>👤 {monNom} • 📱 {monTelephone}</p>
            <p style={{ margin: "15px 0 0", background: "#222", padding: "12px", borderRadius: "10px", fontSize: "13px", wordBreak: "break-all" }}>{lien}</p>
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              <button onClick={() => copier(monCode)} style={{ flex: 1, background: "white", color: "black", padding: "12px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>📋 Copier Code</button>
              <button onClick={() => copier(lien)} style={{ flex: 1, background: "#FFC107", color: "black", padding: "12px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>🔗 Copier Lien</button>
            </div>
            <a href={`https://wa.me/?text=${encodeURIComponent(messageWhatsApp)}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "14px", borderRadius: "10px", fontWeight: "bold", display: "block", textDecoration: "none", marginTop: "10px" }}>💬 PARTAGER SUR WHATSAPP</a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginTop: "15px" }}>
            <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>👥 Filleuls</p>
              <p style={{ margin: "5px 0 0", fontSize: "24px", fontWeight: "bold" }}>{filleuls.length}</p>
            </div>
            <div style={{ background: "#FFF3E0", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>💰 Ils ont gagné</p>
              <p style={{ margin: "5px 0 0", fontSize: "18px", fontWeight: "bold", color: "#FF9800" }}>{totalGagneParFilleuls} F</p>
            </div>
            <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>💳 Tes 10%</p>
              <p style={{ margin: "5px 0 0", fontSize: "20px", fontWeight: "bold", color: "#1565C0" }}>{solde} F</p>
            </div>
          </div>

          <button onClick={() => setShowRetrait(true)} style={{ background: "#00C853", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px", width: "100%", marginTop: "12px" }}>💸 RETIRER {solde} FCFA</button>

          {/* POPUP RETRAIT */}
          {showRetrait && (
            <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
              <div style={{ background: "white", padding: "20px", borderRadius: "15px", width: "100%", maxWidth: "400px" }}>
                <h2 style={{ margin: "0" }}>💸 Retirer {solde} FCFA</h2>
                <p style={{ color: "#666" }}>Comment veux-tu recevoir ton argent ?</p>

                <p style={{ fontWeight: "bold", marginBottom: "5px" }}>1. Choisis ta méthode :</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    { nom: "Airtel Money", emoji: "🔴", desc: "Gabon, Congo" },
                    { nom: "MTN MoMo", emoji: "🟡", desc: "Cameroun, Côte d'Ivoire" },
                    { nom: "Orange Money", emoji: "🟠", desc: "Sénégal, Mali, Côte d'Ivoire" },
                    { nom: "M-Pesa", emoji: "🟢", desc: "Kenya, Tanzanie" },
                    { nom: "Virement Bancaire", emoji: "🏦", desc: "Pour gros montants" },
                    { nom: "En Espèces", emoji: "💵", desc: "En main propre" },
                  ].map((m) => (
                    <button key={m.nom} onClick={() => setMethode(m.nom)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", borderRadius: "10px", border: methode === m.nom ? "2px solid #00C853" : "1px solid #ddd", background: methode === m.nom ? "#E8F5E9" : "white", textAlign: "left" }}>
                      <span><b>{m.emoji} {m.nom}</b><br /><span style={{ fontSize: "12px", color: "#666" }}>{m.desc}</span></span>
                      <span>{methode === m.nom ? "✅" : ""}</span>
                    </button>
                  ))}
                </div>

                <p style={{ fontWeight: "bold", marginBottom: "5px", marginTop: "15px" }}>2. Ton numéro pour recevoir :</p>
                <input value={numeroRetrait} onChange={(e) => setNumeroRetrait(e.target.value)} placeholder="Ex : +241 06 00 00 00" style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid #ddd", boxSizing: "border-box" }} />
                <p style={{ fontSize: "12px", color: "#666" }}>C'est sur ce numéro que le patron va t'envoyer l'argent !</p>

                <button onClick={demanderRetrait} style={{ background: "#00C853", color: "white", padding: "15px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%", marginTop: "10px" }}>✅ CONFIRMER LE RETRAIT - {solde} FCFA via {methode}</button>
                <button onClick={() => setShowRetrait(false)} style={{ background: "#eee", padding: "12px", border: "none", borderRadius: "10px", width: "100%", marginTop: "8px" }}>❌ Annuler</button>
              </div>
            </div>
          )}

          {/* MES DEMANDES DE RETRAIT */}
          {demandes.length > 0 && (
            <>
              <h2 style={{ marginTop: "20px" }}>💸 Mes demandes de retrait</h2>
              {demandes.map((d: any, i: number) => (
                <div key={i} style={{ background: "#FFF3E0", padding: "12px", borderRadius: "10px", marginTop: "8px", border: "1px solid #FFCC80" }}>
                  <p style={{ margin: "0", fontWeight: "bold" }}>💰 {d.montant} FCFA - {d.statut}</p>
                  <p style={{ margin: "5px 0 0", fontSize: "13px" }}>📱 {d.methode} - {d.numero}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>📅 {d.date}</p>
                  <p style={{ margin: "5px 0 0", fontSize: "12px", color: "#E65100" }}>⏳ Le patron va t'envoyer l'argent sur ce numéro !</p>
                </div>
              ))}
            </>
          )}

          <div style={{ border: "1px dashed #999", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
            <p style={{ margin: "0", fontWeight: "bold", fontSize: "13px" }}>🧪 Pour tester : Quand ton filleul gagne, ajoute son gain ici</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px" }}>
              <input value={nomFilleul} onChange={(e) => setNomFilleul(e.target.value)} placeholder="Nom du filleul ex : Paul" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
              <input value={gainFilleul} onChange={(e) => setGainFilleul(e.target.value)} placeholder="Combien il a gagné ? ex : 10000" inputMode="numeric" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
              <button onClick={ajouterGain} style={{ background: "#111", color: "white", padding: "12px", border: "none", borderRadius: "8px", fontWeight: "bold" }}>✅ AJOUTER SON GAIN - Je touche 10%</button>
            </div>
          </div>

          <h2 style={{ marginTop: "20px" }}>👥 Mes gains ({filleuls.length})</h2>
          {filleuls.length === 0 && (
            <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
              <p style={{ fontSize: "30px", margin: "0" }}>😢</p>
              <p>Aucun gain pour le moment !</p>
              <p>Partage ton lien pour que tes amis gagnent, et toi aussi !</p>
            </div>
          )}
          {filleuls.map((f: any, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", border: "1px solid #eee", padding: "12px", borderRadius: "10px", marginTop: "8px" }}>
              <div>
                <p style={{ margin: "0", fontWeight: "bold" }}>👤 {f.nom}</p>
                <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>Il a gagné {f.gainFilleul} F • 📅 {f.date}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: "0", color: "#00C853", fontWeight: "bold" }}>+{f.maPart} F (10%)</p>
                <button onClick={() => supprimerFilleul(i)} style={{ background: "none", border: "none", color: "red", fontSize: "12px" }}>🗑️ Supprimer</button>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}