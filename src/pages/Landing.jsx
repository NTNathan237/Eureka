import { MobileDisplayNotice } from '@/components/landing/MobileDisplayNotice'
import { Link } from 'react-router-dom'
import { Lightbulb, Tags, ListChecks, Search, ArrowRight } from 'lucide-react'
import { TypewriterTitle, Reveal, AdvantagesCarousel } from '@/components/landing/sections'
import { useEffect } from 'react'
const API_URL = import.meta.env.VITE_API_URL
const avantages = [
  { title: 'Capture rapide', texte: 'Enregistre une idée avec un titre et une description.', Icon: Lightbulb },
  { title: 'Tags', texte: 'Classe tes projets avec des tags pour les retrouver.', Icon: Tags },
  { title: 'États', texte: 'Suis chaque projet de son démarrage à sa fin.', Icon: ListChecks },
  { title: 'Recherche', texte: 'Retrouve un projet depuis la liste.', Icon: Search },
]

export default function Landing() {
  useEffect(()=>{
    async function checkHealth(){
      const res = await fetch(`${API_URL}/health`)
      if(!res.ok)
      {
        alert("Serveur indisponible")
      }
    }
    checkHealth()
  },[])
  return <div className="min-h-screen bg-white text-gray-700">
    <nav className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b bg-white px-3 py-3 sm:px-6 md:px-8">
      <Link to="/" className="flex shrink-0 items-center gap-1 text-xl font-bold text-main sm:gap-2 sm:text-2xl"><Lightbulb aria-hidden /> Eureka</Link>
      <div className="flex gap-2">
        <Link className="rounded-lg border border-main px-2 py-2 text-xs font-medium text-main sm:px-3 sm:text-base" to="/connexion">Se connecter</Link>
        <Link className="rounded-lg bg-main px-2 py-2 text-xs font-medium text-white hover:bg-main-700 sm:px-3 sm:text-base" to="/inscription">S’inscrire</Link>
      </div>
    </nav>
    <MobileDisplayNotice />
    <section className="bg-main-50 px-4 py-10 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-2 md:gap-10">
        <div><h1 className="text-3xl font-bold text-main sm:text-4xl md:text-5xl">Ne perds plus jamais une idée de projet</h1>
          <p className="mt-4 text-lg">Capture tes idées, classe-les et retrouve-les quand tu en as besoin.</p>
          <Link to="/inscription" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-main px-5 py-3 font-semibold text-white hover:bg-main-700">Commencer <ArrowRight size={20} /></Link>
        </div>
        <div className="rounded-2xl border border-main-100 bg-white p-6 shadow-lg" aria-label="Exemple de fiche projet">
          <p className="text-sm font-medium text-main">Exemple de fiche</p>
          <h2 className="mt-3 text-2xl font-bold text-main-800">Atelier de lecture</h2>
          <p className="mt-2">Préparer une rencontre autour d’un livre.</p>
          <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-main-100 px-3 py-1 text-sm text-main-800">Culture</span><span className="rounded-full bg-main-50 px-3 py-1 text-sm text-main">En attente</span></div>
        </div>
      </div>
    </section>
    <nav className="flex justify-center gap-4 bg-main px-4 py-3 text-white" aria-label="Sections"><a href="#quoi">Quoi</a><a href="#pourquoi">Pourquoi</a><a href="#comment">Comment</a></nav>
    <section id="quoi" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"><TypewriterTitle text="C’est quoi Eureka ?" /><Reveal className="mt-4"><p className="max-w-2xl">Eureka est un espace pour recueillir tes idées de projets et suivre leur état.</p></Reveal></section>
    <section id="pourquoi" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"><TypewriterTitle text="Pourquoi Eureka ?" /><div className="mt-6"><AdvantagesCarousel slides={avantages} /></div></section>
    <section id="comment" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"><TypewriterTitle text="Comment ça marche ?" />
      <ol className="mt-6 grid gap-4 md:grid-cols-3">{['Crée un projet', 'Ajoute des tags', 'Mets son état à jour'].map((texte, i) => <li key={texte} className="rounded-xl bg-main-50 p-6"><span className="text-2xl font-bold text-main">{i + 1}</span><p className="mt-2 font-medium">{texte}</p></li>)}</ol>
    </section>
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"><TypewriterTitle text="Fini les idées perdues" /><p className="mt-4">Une idée notée reste disponible quand tu es prêt à la reprendre.</p><p className="mt-3">Eureka rassemble les idées et leur suivi dans un espace dédié.</p></section>
    <footer className="flex flex-wrap items-center justify-between gap-4 bg-main px-4 py-6 text-white sm:px-6">
      <nav className="flex gap-4"><Link to="/a-propos">À propos</Link><Link to="/faq">FAQ</Link><Link to="/support">Assistance</Link></nav>
      <p>© {new Date().getFullYear()} Eureka. Tous droits réservés.</p>
    </footer>
  </div>
}