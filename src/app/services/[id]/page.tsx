"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function DetailService() {
  const params = useParams();
  const router = useRouter();
  const [service, setService] = useState<any>(null);
  const [photoGrande, setPhotoGrande] = useState<string | null>(null);
  const [nomClient, setNomClient] = useState("");
  const [telClient, setTelClient] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("services_liste") || "[]");
    const trouve = data.find((s: any) => s.id === params.id);
    setService(trouve);
    if (trouve?.photos?.length > 0) setPhotoGrande(trouve.photos[0]);
  }, [params.id]);

  if (!service) return <div style={{ padding: "20px", textAlign: "center" }}><p>Chargement...</p><Link href="/services">← Retour</Link></div>;

  function reserver() {
    if (!nomClient || !telClient) { alert("Mets ton nom et ton téléphone pour réserver !"); return; }
    if (!confirm("Tu veux réserver " + service.nom + " à " + service.prix + " ?")) return;
    const tous = JSON.parse(localStorage.getItem("services_liste") || "[]");
    const maj = tous.map((s: any) => s.id === service.id ? { ...s, reserve: true, clientNom: nomClient, telClient: telClient } : s);
    localStorage.setItem("services_liste", JSON.stringify(maj));
    setService({ ...service, reserve: true, clientNom: nomClient });
    alert("🎉 Réservé ! Contacte vite le prestataire sur WhatsApp !");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
      <Link href="/services">← Retour Services</Link>
      {service.reserve && <div style={{ background: "#1565C0", color: "white", padding: "12px", borderRadius: "10px", textAlign: "center", marginTop: "15px", fontWeight: "bold" }}>📅 RÉSERVÉ par {service.clientNom}</div>}
      {service.photos && service.photos.length > 0 ? (
        <div style={{ marginTop: "15px" }}>
          <img src={photoGrande || service.photos[0]} onClick={() => window.open(photoGrande || service.photos[0], "_blank")} style={{ width: "100%", height: "340px", objectFit: "cover", borderRadius: "15px", cursor: "pointer" }} />
          {service.photos.length > 1 && (
            <div style={{ display: "flex", gap: "8px", overflowX: "auto", marginTop: "10px" }}>
              {service.photos.map((p: string, i: number) => (
                <img key={i} src={p} onClick={() => setPhotoGrande(p)} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px", cursor: "pointer", border: (photoGrande || service.photos[0]) === p ? "3px solid #1565C0" : "2px solid #eee", flexShrink: 0 }} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginTop: "15px", background: "#f9f9f9", padding: "40px", borderRadius: "15px", textAlign: "center", fontSize: "50px" }}>💼</div>
      )}
      <h1 style={{ marginTop: "15px", marginBottom: "5px" }}>{service.nom}</h1>
      <p style={{ margin: "0", color: "#1565C0", fontWeight: "bold", fontSize: "26px" }}>{service.prix}</p>
      <p style={{ color: "#666", margin: "10px 0 0" }}>📍 {service.lieu} • 📅 {service.date}</p>
      <p style={{ background: "#f9f9f9", padding: "12px", borderRadius: "10px" }}>{service.desc || "Pas de description"}</p>
      <div style={{ border: "2px solid #eee", padding: "15px", borderRadius: "12px", marginTop: "15px" }}>
        <h3 style={{ margin: "0" }}>👤 Prestataire : {service.prestataire}</h3>
        <p style={{ margin: "10px 0" }}>📱 {service.telephone}</p>
      </div>
      {!service.reserve ? (
        <div style={{ border: "2px solid #00C853", padding: "15px", borderRadius: "12px", marginTop: "15px", background: "#E8F5E9" }}>
          <h2 style={{ margin: "0", textAlign: "center" }}>📅 RÉSERVER CE SERVICE</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
            <input value={nomClient} onChange={(e) => setNomClient(e.target.value)} placeholder="Ton nom ex : Jean" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <input value={telClient} onChange={(e) => setTelClient(e.target.value)} placeholder="Ton téléphone / WhatsApp" style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
            <button onClick={reserver} style={{ background: "#00C853", color: "white", padding: "16px", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "18px" }}>✅ RÉSERVER - {service.prix}</button>
            <a href={`https://wa.me/${(service.telephone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Bonjour " + service.prestataire + ", je veux réserver : " + service.nom + " à " + service.prix)}`} target="_blank" style={{ background: "#25D366", color: "white", padding: "14px", borderRadius: "10px", fontWeight: "bold", textAlign: "center", display: "block", textDecoration: "none" }}>💬 CONTACTER SUR WHATSAPP</a>
          </div>
        </div>
      ) : (
        <div style={{ background: "#f9f9f9", padding: "15px", borderRadius: "12px", marginTop: "15px", textAlign: "center" }}>
          <p>Ce service est déjà réservé.</p>
          <button onClick={() => router.push("/services")} style={{ background: "#111", color: "white", padding: "12px 20px", border: "none", borderRadius: "10px", fontWeight: "bold" }}>Voir les autres services →</button>
        </div>
      )}
    </div>
  );
}