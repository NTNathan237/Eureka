import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { Lightbulb, CalendarDays, LogOut } from 'lucide-react'
const ListView = lazy(() => import('./listView'))
const SearchView = lazy(() => import('./searchView'))
const ProjectView = lazy(() => import('./projectView'))
import Login from './pages/Login'
import Register from './pages/Register'
import Landing from './pages/Landing'
import InfoPage from './pages/InfoPage'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import { getItem } from './lib/api'
import { Button } from './components/ui/button'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

function AppContent() {
  const { user, logout, loading } = useAuth();

  function useItemQuery(item) {
    const { data, error } = useQuery({
      queryKey: [item],
      queryFn: () => getItem(item),
      enabled: !!user,
    });
    return [data ?? [], error];
  }

  const [tags, errorTags] = useItemQuery("tag")
  const [projets, errorProjets] = useItemQuery("projet");
  const [projet_tag, errorProjet_tag] = useItemQuery("projet_tag")

  if (errorProjets || errorTags || errorProjet_tag) { console.error(errorProjets || errorTags || errorProjet_tag) }

  const [active_tags, setActive_tags] = useState([])
  const [added_tags, setAdded_tags] = useState([])
  const [search, setSearch] = useState('')
  const [projet_actif_id, setActive_id] = useState(null)


  if (loading) {
    return <div className="min-h-screen bg-[#C4C2C2] flex items-center justify-center">Chargement...</div>;
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />
        <Route path="/a-propos" element={<InfoPage application="Eureka" page="a-propos" />} />
        <Route path="/faq" element={<InfoPage application="Eureka" page="faq" />} />
        <Route path="/support" element={<InfoPage application="Eureka" page="support" />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace={true} />} />
      </Routes>
    );
  }

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-4 md:px-10">
        <h1 className="flex items-center gap-2 text-4xl font-extrabold text-main"><Lightbulb size={30} /> Eureka</h1>
        <div className="flex items-center gap-4">
          <span className="font-bold text-main">Bienvenue, {user.name}</span>
          <Button onClick={logout} variant="outline"><LogOut size={18} /> Déconnexion</Button>
        </div>
      </header>
      <div className="flex min-h-[75vh] flex-col bg-[#c4c2c2] lg:flex-row">
        <aside className="shrink-0 bg-main px-4 py-5 text-white lg:w-64">
          <p className="mb-4 px-2 text-lg font-bold">Applications</p>
          <nav className="flex flex-wrap gap-2 lg:flex-col" aria-label="Applications">
            {import.meta.env.VITE_KAIROS_URL
              ? <a className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-main-700" href={import.meta.env.VITE_KAIROS_URL}><CalendarDays size={22} /> Kairos</a>
              : <span className="flex items-center gap-3 rounded-lg px-3 py-3 text-main-100"><CalendarDays size={22} /> Kairos</span>}
            <Link className="flex items-center gap-3 rounded-lg bg-white px-3 py-3 font-bold text-main" to="/app" aria-current="page"><Lightbulb size={22} /> Eureka</Link>
          </nav>
        </aside>
        <Suspense fallback={<p className="p-4">Chargement de l’espace…</p>}>
          <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 md:flex-row md:justify-center md:p-6">
            <ListView projets={projets} projet_tag={projet_tag} projet_actif_id={projet_actif_id} search={search} setActive_id={setActive_id} active_tags={active_tags} />
            <section className="flex min-w-0 w-full max-w-4xl flex-col gap-5">
              <SearchView setAdded_tags={setAdded_tags} added_tags={added_tags} setSearch={setSearch} tags={tags} active_tags={active_tags} setActive_tags={setActive_tags} />
              <ProjectView projet_actif_id={projet_actif_id} setAdded_tags={setAdded_tags} added_tags={added_tags} projet_tag={projet_tag} projets={projets} tags={tags} />
            </section>
          </main>
        </Suspense>
      </div>
      <footer className="flex flex-wrap justify-around gap-2 bg-main p-5 text-white"><p>Fait par GGX</p><p>Tous droits réservés</p></footer>
    </>
  )
}

function App({client}) {
  return (
    <AuthProvider query={client}>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

export default App