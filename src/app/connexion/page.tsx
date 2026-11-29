"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Connexion() {
  const router = useRouter();
  const [telephone, setTelephone] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  function seConnecter(e: any) {
    e.preventDefault();
    const tous = JSON.parse(localStorage.getItem("utilisateurs") || "[]");
    const trouve = tous.find((u: any) => u.telephone === telephone && u.motDePasse === motDePasse);
    if (!trouve) {
      alert("❌ Téléphone ou mot de passe faux !");
      return;
    }
    localStorage.setItem("utilisateur_connecte", JSON.stringify(trouve));
    alert("👋 Bonjour " + trouve.nom + " !");
    router.push("/missions");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>🔓 Connexion</h1>
      <form onSubmit={seConnecter} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
        <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="📱 Ton téléphone ex : +241..." style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="🔑 Ton mot de passe" type="password" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <button type="submit" style={{ background: "#00C853", color: "white", padding: "14px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ SE CONNECTER</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "15px" }}>Pas de compte ? <Link href="/inscription">S'inscrire ici</Link></p>
      <p style={{ textAlign: "center" }}><Link href="/missions">← Voir les missions sans compte</Link></p>
    </div>
  );
}