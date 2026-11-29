"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Inscription() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  function sinscrire(e: any) {
    e.preventDefault();
    if (!nom || !telephone || !motDePasse) {
      alert("Remplis tout !");
      return;
    }
    const utilisateur = {
      nom: nom,
      telephone: telephone,
      motDePasse: motDePasse,
      dateInscription: new Date().toLocaleDateString(),
    };
    const tous = JSON.parse(localStorage.getItem("utilisateurs") || "[]");
    const deja = tous.find((u: any) => u.telephone === telephone);
    if (deja) {
      alert("Ce téléphone est déjà utilisé ! Va te connecter !");
      return;
    }
    tous.push(utilisateur);
    localStorage.setItem("utilisateurs", JSON.stringify(tous));
    localStorage.setItem("utilisateur_connecte", JSON.stringify(utilisateur));
    alert("🎉 Bienvenue " + nom + " ! Ton compte est créé !");
    router.push("/missions");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>📝 Inscription</h1>
      <p style={{ background: "#E8F5E9", padding: "12px", borderRadius: "10px" }}>
        Crée ton compte en 10 secondes !<br />
        Avec le même compte tu peux être <b>Client</b> ou <b>Missionnaire</b>.
      </p>
      <form onSubmit={sinscrire} style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
        <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ton nom ex : Jean Mbaye" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />
        <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="📱 Ton téléphone ex : +241..." style={{ padding: "14px", borderRadius: "10px", border: "2px solid #1565C0" }} />
        <input value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="🔑 Ton mot de passe" type="password" style={{ padding: "14px", borderRadius: "10px", border: "1px solid #ddd" }} />

        <button type="submit" style={{ background: "#1565C0", color: "white", padding: "14px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>✅ CRÉER MON COMPTE</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "15px" }}>Déjà un compte ? <Link href="/connexion">Se connecter</Link></p>
    </div>
  );
}