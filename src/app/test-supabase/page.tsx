export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A1A2F] text-white">
      {/* HEADER */}
      <header className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-black">🌍 AFRICA<span className="text-yellow-400"> LINK</span></h1>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-white/30 rounded-full">Se connecter</button>
          <button className="px-4 py-2 bg-yellow-400 text-black font-bold rounded-full">S'inscrire</button>
        </div>
      </header>

      {/* HERO */}
      <main className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <p className="bg-white/10 inline-block px-4 py-1 rounded-full text-sm">Gabon • Congo • Cameroun • Sénégal • Côte d'Ivoire</p>
        <h2 className="text-5xl md:text-6xl font-black leading-tight mt-6">
          Trouve un emploi.<br/>
          <span className="text-yellow-400">Trouve un talent.</span><br/>
          En Afrique.
        </h2>
        <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
          La plateforme qui connecte les talents africains aux entreprises qui recrutent, sans frontières.
        </p>

        <div className="flex flex-col md:flex-row gap-3 justify-center mt-8">
          <input placeholder="Quel métier cherches-tu ? Ex: Chauffeur, Comptable..." className="px-5 py-4 rounded-full text-black w-full md:w-96" />
          <button className="px-8 py-4 bg-yellow-400 text-black font-bold rounded-full">Rechercher →</button>
        </div>

        {/* PAYS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 text-left">
          {[
            { pays: "Gabon", ville: "Libreville • Port-Gentil", nb: "124 offres" },
            { pays: "Congo", ville: "Brazzaville • Pointe-Noire", nb: "98 offres" },
            { pays: "Cameroun", ville: "Douala • Yaoundé", nb: "210 offres" },
            { pays: "Sénégal", ville: "Dakar • Thiès", nb: "156 offres" },
          ].map((c) => (
            <div key={c.pays} className="bg-white/10 p-5 rounded-2xl border border-white/10">
              <h3 className="font-bold text-xl">{c.pays}</h3>
              <p className="text-white/60 text-sm mt-1">{c.ville}</p>
              <p className="text-yellow-400 font-bold mt-3">{c.nb}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-12">
          <button className="px-8 py-4 bg-white text-black font-bold rounded-full">Je cherche un emploi</button>
          <button className="px-8 py-4 border border-white/30 font-bold rounded-full">Je recrute un talent</button>
        </div>
      </main>

      <footer className="text-center text-white/40 pb-8 text-sm">© 2026 AFRICA LINK - Fait pour l'Afrique</footer>
    </div>
  );
}