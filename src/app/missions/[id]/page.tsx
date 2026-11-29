"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function DetailMission() {
  const params = useParams();
  const router = useRouter();
  const [mission, setMission] = useState<any>(null);
  const [role, setRole] = useState<"patron" | "client" | "missionnaire">("client");
  const [numMissAirtel, setNumMissAirtel] = useState("");
  const [numMissMobicash, setNumMissMobicash] = useState("");
  const [nomMissionnaire, setNomMissionnaire] = useState("");
  const [photoGrande, setPhotoGrande] = useState<string | null>(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    const trouvee = data.find((m: any) => m.id === params.id);
    setMission(trouvee);
    if (trouvee) {
      setNumMissAirtel(trouvee.numMissionnaireAirtel || "");
      setNumMissMobicash(trouvee.numMissionnaireMobicash || "");
      setNomMissionnaire(trouvee.nomMissionnaire || "");
      if (trouvee.photos && trouvee.photos.length > 0) {
        setPhotoGrande(trouvee.photos[0]);
      }
    }
  }, [params.id]);

  if (!mission) return <div style={{ padding: "20px", textAlign: "center" }}><p>Chargement...</p><Link href="/missions">← Retour</Link></div>;

  const prixTotalNum = parseInt((mission.prixTotal || mission.prix || "0").replace(/[^0-9]/g, "")) || 0;
  const commissionNum = mission.commission ? parseInt(mission.commission.replace(/[^0-9]/g, "")) : Math.round(prixTotalNum * 0.10);
  const gainNum = mission.gainMissionnaire ? parseInt(mission.gainMissionnaire.replace(/[^0-9]/g, "")) : prixTotalNum - commissionNum;
  const numAirtelApp = "+24176409985";
  const numMobicashApp = "+24162811464";
  const estAcceptee = mission.statutMission === "acceptee";
  const estTerminee = mission.statutMission === "terminee";
  const photos = mission.photos || [];

  function copier(t: string) { navigator.clipboard.writeText(t); alert("Copié : " + t); }

  function publierMission() {
    if (!confirm("Tu as VRAIMENT envoyé " + commissionNum + " FCFA à " + numAirtelApp + " ?")) return;
    const toutes = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    const maj = toutes.map((m: any) => m.id === mission.id ? { ...m, statut: "publiee" } : m);
    localStorage.setItem("mes_missions", JSON.stringify(maj));
    alert("✅ Publiée !");
    router.push("/missions");
  }

  function accepterMission() {
    if (!nomMissionnaire) { alert("Mets ton nom !"); return; }
    if (!numMissAirtel && !numMissMobicash) { alert("Mets un numéro pour être payé !"); return; }
    const toutes = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    const maj = toutes.map((m: any) => m.id === mission.id ? { ...m, statutMission: "acceptee", nomMissionnaire: nomMissionnaire, numMissionnaireAirtel: numMissAirtel, numMissionnaireMobicash: numMissMobicash } : m);
    localStorage.setItem("mes_missions", JSON.stringify(maj));
    setMission({ ...mission, statutMission: "acceptee", nomMissionnaire: nomMissionnaire, numMissionnaireAirtel: numMissAirtel, numMissionnaireMobicash: numMissMobicash });
    alert("🎉 Tu as accepté la mission !");
  }

  function terminerMission() {
    if (!confirm("Travail VRAIMENT fini ?")) return;
    const toutes = JSON.parse(localStorage.getItem("mes_missions") || "[]");
    const maj = toutes.map((m: any) => m.id === mission.id ? { ...m, statutMission: "terminee" } : m);
    localStorage.setItem("mes_missions", JSON.stringify(maj));
    setMission({ ...mission, statutMission: "terminee" });
    alert("✅ Mission terminée !");
  }

  const styleRole = (r: string) => ({ flex: 1, padding: "10px", borderRadius: "10px", border: "1px solid #ddd", background: role === r ? (r === "patron" ? "#FF9800" : r === "client" ? "#1565C0" : "#00C853") : "white", color: role === r ? "white" : "black", fontWeight: "bold" as const, fontSize: "13px" });

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <Link href="/missions">← Retour</Link>

      {/* SELECTION ROLE */}
      <div style={{ background: "#f5f5f5", padding: "12px", borderRadius: "12px", marginTop: "10px" }}>
        <p style={{ margin: "0 0 8px", fontSize: "13px", fontWeight: "bold", textAlign: "center" }}>👀 Tu es qui ? Tu peux changer à tout moment !</p>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => setRole("patron")} style={styleRole("patron")}>👑 PATRON</button>
          <button onClick={() => setRole("client")} style={styleRole("client")}>🧑 CLIENT</button>
          <button onClick={() => setRole("missionnaire")} style={styleRole("missionnaire")}>👷 MISSIONNAIRE</button>
        </div>
      </div>

      {/* ===== PHOTOS ===== */}
      {photos.length > 0 ? (
        <div style={{ marginTop: "15px" }}>
          {/* GRANDE PHOTO */}
          <img
            src={photoGrande || photos[0]}
            onClick={() => window.open(photoGrande || photos[0], "_blank")}
            style={{ width: "100%", height: "320px", objectFit: "cover", borderRadius: "15px", cursor: "pointer" }}
          />
          <p style={{ textAlign: "center", fontSize: "12px", color: "#999", margin: "5px 0 0" }}>Clique sur la photo pour l'agrandir 🔍</p>
          {/* PETITES PHOTOS */}
          {photos.length > 1 && (
            <div style={{ display: "flex", gap: "8px", overflowX: "auto", marginTop: "10px", paddingBottom: "5px" }}>
              {photos.map((p: string, i: number) => (
                <img
                  key={i}
                  src={p}
                  onClick={() => setPhotoGrande(p)}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    cursor: "pointer",
                    border: (photoGrande || photos[0]) === p ? "3px solid #1565C0" : "2px solid #eee",
                    flexShrink: 0
                  }}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginTop: "15px", background: "#f9f9f9", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
          <p style={{ fontSize: "40px", margin: "0" }}>📷</p>
          <p style={{ margin: "5px 0 0", color: "#999", fontSize: "13px" }}>Aucune photo pour cette mission</p>
        </div>
      )}

      {/* TITRE + INFOS */}
      <h1 style={{ marginTop: "15px", marginBottom: "5px" }}>{mission.titre}</h1>
      <p style={{ color: "#666", margin: "0" }}>📍 {mission.pays} - {mission.lieu}</p>
      <p style={{ color: "#999", fontSize: "12px", margin: "5px 0 0" }}>👤 Par {mission.nomCreateur || "Anonyme"} • 📅 {mission.date || ""}</p>

      <p style={{ background: "#f9f9f9", padding: "12px", borderRadius: "10px", marginTop: "12px" }}>{mission.desc}</p>

      {estAcceptee && <div style={{ background: "#E3F2FD", padding: "12px", borderRadius: "10px", textAlign: "center" }}><b>🔒 Réservée par {mission.nomMissionnaire}</b></div>}
      {estTerminee && <div style={{ background: "#E8F5E9", padding: "12px", borderRadius: "10px", textAlign: "center", marginTop: "10px" }}><b>✅ Terminée</b></div>}

      {/* PATRON */}
      {role === "patron" && (
        <div style={{ background: "#FFF3E0", border: "2px solid #FF9800", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
          <h2 style={{ margin: "0" }}>👑 TABLEAU PATRON - TOUT</h2>
          <p>💰 Total client : <b>{prixTotalNum} FCFA</b></p>
          <p>🏦 TA commission : <b>{commissionNum} FCFA</b> → {numAirtelApp} / {numMobicashApp}</p>
          <p>👷 Gain missionnaire : <b>{gainNum} FCFA</b> → {numMissAirtel} / {numMissMobicash}</p>
          <p>📊 Statut : {mission.statut} - Mission : {estAcceptee ? "Acceptée par " + mission.nomMissionnaire : estTerminee ? "Terminée" : "Disponible"}</p>
          {mission.statut === "en_attente_paiement" && <button onClick={publierMission} style={{ background: "#00C853", color: "white", padding: "12px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%" }}>✅ J'ai reçu {commissionNum} FCFA → PUBLIER</button>}
        </div>
      )}

      {/* CLIENT */}
      {role === "client" && (
        <div>
          <div style={{ background: "#E3F2FD", padding: "15px", borderRadius: "12px", margin: "15px 0" }}><p style={{ margin: "0", fontSize: "18px" }}>💰 Tu paies au total : <b>{prixTotalNum} FCFA</b></p></div>
          <div style={{ border: "2px solid #FF9800", padding: "15px", borderRadius: "12px", marginBottom: "12px" }}>
            <h3 style={{ margin: "0" }}>🏦 1. Payer pour publier : {commissionNum} FCFA</h3>
            <p>🔴 Airtel Money : <b>{numAirtelApp}</b></p>
            <button onClick={() => copier(numAirtelApp)} style={{ background: "#FF9800", color: "white", padding: "10px", border: "none", borderRadius: "8px", fontWeight: "bold", width: "100%" }}>📋 Copier</button>
          </div>
          <div style={{ border: "2px solid #00C853", padding: "15px", borderRadius: "12px" }}>
            <h3 style={{ margin: "0" }}>👷 2. Payer le missionnaire : {gainNum} FCFA</h3>
            {!estAcceptee && <p>⏳ En attente d'un missionnaire...</p>}
            {(estAcceptee || estTerminee) && <div><p>Ton missionnaire : <b>{mission.nomMissionnaire}</b></p><p>🔴 {numMissAirtel}</p><p>🔵 {numMissMobicash}</p><button onClick={() => copier(numMissAirtel || numMissMobicash)} style={{ background: "#00C853", color: "white", padding: "10px", border: "none", borderRadius: "8px", fontWeight: "bold", width: "100%" }}>📋 Copier son numéro</button></div>}
          </div>
        </div>
      )}

      {/* MISSIONNAIRE */}
      {role === "missionnaire" && (
        <div>
          <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "12px", margin: "15px 0", textAlign: "center" }}>
            <p style={{ margin: "0" }}>Tu gagnes :</p>
            <p style={{ margin: "5px 0 0", color: "#00C853", fontWeight: "bold", fontSize: "28px" }}>{gainNum} FCFA</p>
          </div>
          {!estAcceptee && mission.statut !== "en_attente_paiement" && (
            <div style={{ border: "2px solid #1565C0", padding: "15px", borderRadius: "12px", background: "#E3F2FD" }}>
              <h3 style={{ margin: "0" }}>🙋 Accepter la mission</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                <input value={nomMissionnaire} onChange={(e) => setNomMissionnaire(e.target.value)} placeholder="Ton nom ex : Jean" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
                <input value={numMissAirtel} onChange={(e) => setNumMissAirtel(e.target.value)} placeholder="Ton Airtel Money ex : +241..." style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
                <input value={numMissMobicash} onChange={(e) => setNumMissMobicash(e.target.value)} placeholder="Ton Mobicash ex : +241..." style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
                <button onClick={accepterMission} style={{ background: "#1565C0", color: "white", padding: "14px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>✅ ACCEPTER LA MISSION</button>
              </div>
            </div>
          )}
          {estAcceptee && <div style={{ border: "2px solid #00C853", padding: "15px", borderRadius: "12px" }}><h3 style={{ margin: "0" }}>✅ C'est ta mission, {mission.nomMissionnaire} !</h3><p>Tes numéros : {numMissAirtel} / {numMissMobicash}</p><button onClick={terminerMission} style={{ background: "#00C853", color: "white", padding: "14px", border: "none", borderRadius: "10px", fontWeight: "bold", width: "100%" }}>✅ TRAVAIL FINI - Demander {gainNum} FCFA</button></div>}
          {estTerminee && <div style={{ background: "#E8F5E9", padding: "15px", borderRadius: "12px", textAlign: "center" }}><h3>🎉 Bravo !</h3><p>Tu vas recevoir <b>{gainNum} FCFA</b> sur {numMissAirtel}</p></div>}
        </div>
      )}
    </div>
  );
}