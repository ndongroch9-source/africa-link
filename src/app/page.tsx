"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AccueilPage() {
  const [entreprises, setEntreprises] = useState<any[]>([]);
  const [missions, setMissions] = useState<any[]>([]);
  const [solde, setSolde] = useState(0);

  useEffect(() => {
    setEntreprises(JSON.parse(localStorage.getItem("mes_entreprises") || "[]"));
    setMissions(JSON.parse(localStorage.getItem("mes_missions") || "[]"));
    const s = JSON.parse(localStorage.getItem("mon_solde") || "0");
    setSolde(typeof s === "number" ? s : 0);
  }, []);

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", paddingBottom: "40px", fontFamily: "Arial", background: "#fff" }}>

      {/* 🌍 HERO - BELLE COULEUR, PAS DE PHOTO QUI CASSE */}
      <div style={{ borderRadius: "20px", overflow: "hidden", margin: "15px 15px 0", background: "linear-gradient(135deg, #0D7A3E 0%, #00C853 50%, #FFD600 100%)", padding: "25px 20px" }}>
        <p style={{ margin: "0", fontSize: "50px" }}>🌍✨</p>
        <p style={{ margin: "10px 0 0", background: "white", color: "black", display: "inline-block", padding: "6px 12px", borderRadius: "20px", fontWeight: "bold", fontSize: "12px" }}>🌍 100% AFRICAIN • 100% GRATUIT</p>
        <h1 style={{ color: "white", margin: "12px 0 0", fontSize: "32px", lineHeight: "1.1", textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>AFRICA LINK<br />Gagne, Vends,<br />Connecte-toi !</h1>
        <p style={{ color: "white", margin: "10px 0 0", fontSize: "14px", fontWeight: "bold" }}>Missions, Entreprises, Services, Boutique - Tout en un endroit !</p>
        <div style={{ display: "flex", gap: "8px", marginTop: "15px" }}>
          <Link href="/missions" style={{ background: "white", color: "#111", padding: "12px 18px", borderRadius: "25px", fontWeight: "bold", textDecoration: "none", fontSize: "14px" }}>🎯 Gagner →</Link>
          <Link href="/entreprise" style={{ background: "#111", color: "white", padding: "12px 18px", borderRadius: "25px", fontWeight: "bold", textDecoration: "none", fontSize: "14px" }}>🏢 Mon Entreprise</Link>
        </div>
      </div>

      {/* 💰 MON SOLDE RAPIDE */}
      <Link href="/portefeuille" style={{ textDecoration: "none" }}>
        <div style={{ background: "linear-gradient(135deg, #111 0%, #333 100%)", color: "white", margin: "15px 15px 0", padding: "15px", borderRadius: "15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ margin: "0", fontSize: "12px", opacity: 0.7 }}>💰 MON SOLDE</p>
            <p style={{ margin: "3px 0 0", fontSize: "24px", fontWeight: "bold", color: "#00E676" }}>{solde.toLocaleString()} FCFA</p>
            <p style={{ margin: "3px 0 0", fontSize: "12px" }}>Clique pour voir ton portefeuille →</p>
          </div>
          <p style={{ fontSize: "35px", margin: "0" }}>👛</p>
        </div>
      </Link>

      {/* 🔍 BARRE RECHERCHE */}
      <div style={{ padding: "15px 15px 0" }}>
        <input placeholder="🔍 Que cherches-tu ? Ex : poulet, taxi, coiffure..." style={{ width: "100%", padding: "15px", borderRadius: "25px", border: "1px solid #ddd", boxSizing: "border-box", fontSize: "15px", background: "#f5f5f5" }} />
      </div>

      {/* 📊 STATS */}
      <div style={{ display: "flex", gap: "10px", padding: "15px" }}>
        <div style={{ flex: 1, background: "#E8F5E9", padding: "12px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "22px", fontWeight: "bold" }}>{entreprises.length}</p>
          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#666" }}>🏢 Entreprises</p>
        </div>
        <div style={{ flex: 1, background: "#FFF3E0", padding: "12px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "22px", fontWeight: "bold" }}>{missions.length}</p>
          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#666" }}>🎯 Missions</p>
        </div>
        <div style={{ flex: 1, background: "#E3F2FD", padding: "12px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "22px", fontWeight: "bold" }}>16+</p>
          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#666" }}>🌍 Pays</p>
        </div>
        <div style={{ flex: 1, background: "#F3E5F5", padding: "12px", borderRadius: "12px", textAlign: "center" }}>
          <p style={{ margin: "0", fontSize: "22px", fontWeight: "bold" }}>100%</p>
          <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#666" }}>💯 Gratuit</p>
        </div>
      </div>

      {/* 🎯 6 GRANDS BOUTONS - QUI MARCHENT VRAIMENT ! */}
      <h2 style={{ padding: "0 15px", margin: "5px 0 10px" }}>🚀 Que veux-tu faire aujourd'hui ?</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", padding: "0 15px" }}>
        
        <Link href="/missions" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80" alt="Missions" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>🎯</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Missions</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Gagne de l'argent !</p>
            </div>
          </div>
        </Link>

        <Link href="/marketplace" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80" alt="Marketplace" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>🛒</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Marketplace</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Achète & Vends !</p>
            </div>
          </div>
        </Link>

        <Link href="/services" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80" alt="Services" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>🛠️</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Services</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Trouve un pro !</p>
            </div>
          </div>
        </Link>

        <Link href="/entreprise" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80" alt="Entreprises" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>🏢</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Entreprises</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Inscris la tienne !</p>
            </div>
          </div>
        </Link>

        <Link href="/affiliation" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80" alt="Affiliation" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>👥</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Affiliation</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Parraine & Gagne !</p>
            </div>
          </div>
        </Link>

        <Link href="/portefeuille" style={{ textDecoration: "none" }}>
          <div style={{ borderRadius: "15px", overflow: "hidden", position: "relative", height: "140px" }}>
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80" alt="Portefeuille" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "12px" }}>
              <p style={{ margin: "0", fontSize: "28px" }}>👛</p>
              <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "15px" }}>Portefeuille</p>
              <p style={{ margin: "2px 0 0", color: "white", fontSize: "11px" }}>Retire ton argent !</p>
            </div>
          </div>
        </Link>
      </div>

      {/* 🏢 DERNIÈRES ENTREPRISES */}
      <div style={{ padding: "20px 15px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: "0" }}>🏢 Dernières entreprises</h2>
        <Link href="/entreprise" style={{ color: "#1565C0", fontWeight: "bold", textDecoration: "none", fontSize: "13px" }}>Voir tout →</Link>
      </div>
      {entreprises.length === 0 ? (
        <div style={{ margin: "12px 15px 0", background: "#FFF8E1", padding: "20px", borderRadius: "15px", textAlign: "center", border: "2px dashed #FFC107" }}>
          <p style={{ fontSize: "30px", margin: "0" }}>🏢</p>
          <p style={{ margin: "8px 0 0", fontWeight: "bold" }}>Aucune entreprise pour le moment !</p>
          <p style={{ margin: "5px 0 0", fontSize: "13px", color: "#666" }}>Sois la première entreprise d'Afrique !</p>
          <Link href="/entreprise" style={{ background: "#00C853", color: "white", padding: "12px 20px", borderRadius: "10px", fontWeight: "bold", display: "inline-block", textDecoration: "none", marginTop: "12px" }}>➕ INSCRIRE MON ENTREPRISE</Link>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", padding: "12px 15px 0" }}>
          {entreprises.slice(0, 5).map((e: any, i: number) => (
            <Link key={i} href="/entreprise" style={{ textDecoration: "none", minWidth: "180px" }}>
              <div style={{ background: "white", border: "1px solid #eee", borderRadius: "15px", overflow: "hidden" }}>
                {e.photo ? <img src={e.photo} alt={e.nom} style={{ width: "100%", height: "110px", objectFit: "cover" }} /> : <div style={{ background: "#f5f5f5", height: "110px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>{e.emoji}</div>}
                <div style={{ padding: "10px" }}>
                  <p style={{ margin: "0", fontWeight: "bold", color: "black", fontSize: "14px" }}>{e.nom}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#666" }}>{e.drapeau} {e.ville}, {e.pays}</p>
                  <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#00C853", fontWeight: "bold" }}>{e.prix}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* 🎁 PARRAINAGE */}
      <Link href="/affiliation" style={{ textDecoration: "none" }}>
        <div style={{ margin: "20px 15px 0", background: "linear-gradient(135deg, #7B1FA2, #E040FB)", padding: "20px", borderRadius: "15px", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ margin: "0", fontWeight: "bold", fontSize: "17px" }}>🎁 Invite tes amis !</p>
            <p style={{ margin: "5px 0 0", fontSize: "13px" }}>Gagne 500 F par ami invité !<br />Ton code : <b>VIVIA204</b></p>
            <p style={{ margin: "8px 0 0", background: "white", color: "#7B1FA2", padding: "8px 14px", borderRadius: "20px", fontWeight: "bold", display: "inline-block", fontSize: "13px" }}>INVITER →</p>
          </div>
          <p style={{ fontSize: "45px", margin: "0" }}>🎁</p>
        </div>
      </Link>

      {/* 🔥 POPULAIRE */}
      <h2 style={{ padding: "20px 15px 0", margin: "0" }}>🔥 Populaire en ce moment</h2>
      <div style={{ display: "flex", gap: "10px", overflowX: "auto", padding: "12px 15px 0" }}>
        {[
          { nom: "🍗 Poulet", img: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&q=80", lien: "/entreprise" },
          { nom: "💇‍♀️ Coiffure", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80", lien: "/services" },
          { nom: "📱 Réparation", img: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80", lien: "/services" },
          { nom: "🚕 Taxi", img: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=400&q=80", lien: "/services" },
          { nom: "👗 Mode", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80", lien: "/marketplace" },
        ].map((c, i) => (
          <Link key={i} href={c.lien} style={{ textDecoration: "none", minWidth: "130px" }}>
            <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative", height: "100px" }}>
              <img src={c.img} alt={c.nom} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)", padding: "8px" }}>
                <p style={{ margin: "0", color: "white", fontWeight: "bold", fontSize: "12px" }}>{c.nom}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* 📞 AIDE */}
      <div style={{ margin: "20px 15px 0", background: "#f5f5f5", padding: "15px", borderRadius: "12px", textAlign: "center" }}>
        <p style={{ margin: "0", fontWeight: "bold" }}>❓ Besoin d'aide ?</p>
        <p style={{ margin: "5px 0 0", fontSize: "13px", color: "#666" }}>Contacte-nous sur WhatsApp, on te répond vite !</p>
        <a href="https://wa.me/24106000000" target="_blank" style={{ background: "#25D366", color: "white", padding: "12px 20px", borderRadius: "10px", fontWeight: "bold", display: "inline-block", textDecoration: "none", marginTop: "10px" }}>💬 WHATSAPP</a>
      </div>

      <p style={{ textAlign: "center", color: "#999", fontSize: "12px", marginTop: "20px" }}>© 2026 AFRICA LINK - Fait avec ❤️ en Afrique</p>
    </div>
  );
}