import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "Arial", background: "#f9f9f9" }}>
        
        {/* ✅ TON VRAI LOGO EN HAUT */}
        <header style={{ background: "white", padding: "10px 15px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 100 }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            {/* TON LOGO */}
            <img src="/logo.png" alt="AFRICA LINK" style={{ height: "55px", width: "auto", objectFit: "contain" }} />
          </Link>
          <Link href="/portefeuille" style={{ background: "#111", color: "white", padding: "8px 14px", borderRadius: "20px", fontWeight: "bold", textDecoration: "none", fontSize: "13px" }}>👛 Mon Solde</Link>
        </header>

        {/* MENU */}
        <nav style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "10px 15px", background: "white", borderBottom: "1px solid #eee", whiteSpace: "nowrap" }}>
          <Link href="/" style={{ textDecoration: "none", color: "#111", fontWeight: "bold", fontSize: "14px" }}>Accueil</Link>
          <Link href="/missions" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>🎯 Missions</Link>
          <Link href="/marketplace" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>🛒 Marketplace</Link>
          <Link href="/services" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>🛠️ Services</Link>
          <Link href="/affiliation" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>👥 Affiliation</Link>
          <Link href="/portefeuille" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>👛 Portefeuille</Link>
          <Link href="/entreprise" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>🏢 Entreprise</Link>
          <Link href="/administration" style={{ textDecoration: "none", color: "#111", fontSize: "14px" }}>👑 Administration</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}