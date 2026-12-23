import { Link } from 'react-router-dom'

const contenus = {
  'a-propos': ['À propos', 'Cette application aide à organiser le travail et à retrouver les informations importantes au même endroit.'],
  faq: ['Questions fréquentes', null],
  support: ['Assistance', 'Consulte les questions fréquentes pour retrouver les étapes de démarrage. Les coordonnées du support seront ajoutées dès qu’elles seront disponibles.'],
}

export default function InfoPage({ application, page }) {
  const [titre, texte] = contenus[page] || contenus.faq
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12">
      <Link className="font-semibold text-main hover:underline" to="/">Retour à {application}</Link>
      <h1 className="mt-8 text-4xl font-bold text-main">{titre}</h1>
      {texte && <p className="mt-4 text-gray-700">{texte}</p>}
      {page === 'faq' && <div className="mt-6 space-y-4">
        <details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-semibold">Comment commencer ?</summary><p className="mt-2">Crée un compte, puis ouvre ton espace depuis la page de connexion.</p></details>
        <details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-semibold">Comment retrouver mon travail ?</summary><p className="mt-2">Connecte-toi à ton compte pour retrouver ton espace.</p></details>
      </div>}
      <nav className="mt-8 flex flex-wrap gap-4 text-main">
        <Link to="/a-propos">À propos</Link><Link to="/faq">FAQ</Link><Link to="/support">Assistance</Link>
      </nav>
    </main>
  )
}