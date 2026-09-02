import { useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Folder, Tag, Lightbulb } from 'lucide-react'
import ListView from './listView'
import SearchView from './searchView'
import ProjectView from './projectView'
import './App.css'
import { mockProjets, mockprojet_tag, mocktags } from './assets/mock'
import { Spinner } from './components/ui/spinner'
import { Sheet, SheetHeader, SheetTitle, SheetTrigger } from './components/ui/sheet'
import { Button } from './components/ui/button'
import {QueryClient, useQuery} from '@tanstack/react-query'

const queryClient = new QueryClient

const {isLoading,data,error} = useQuery(
['projet', 'queryKey'], // définition de la clé de requête
  () => fetch('http://localhost:3000/eureka/projet')
)
console.log(data)

function App() {
  const [projets, setProjets] = useState(mockProjets)
  const [active_tags, setActive_tags] = useState([])
  const [projet_tag, setProjet_tag] = useState(mockprojet_tag)
  const [search, setSearch] = useState('')
  const [tags, setTags] = useState(mocktags)
  const [projet_actif, setActive] = useState(projets[0])

  const {} = new QueryClient.
  return (
    <>
      <div className='flex flex-row gap-2.5 text-[20px] font-bold bg-main/10'>
        <Spinner className={'size-10 text-main'} />
        <span>Chargement en cours.....</span>
      </div>


      <header className='flex  flex-row justify-evenly items-center h-[80px] bg-white-500 text-lg top-0 bg-white '>
        <h1 className='text-main font-extrabold text-[40px] flex items-center flex-row'><Lightbulb color='#064A8F' size={30} /> Eureka</h1>
        <h2 className='text-main font-bold'>Bienvenue</h2>
      </header>

      <main className='bg-[#C4C2C2] w-[100%] flex flex-row gap-5 '>
        <aside className='bg-white w-[250px]'></aside>
        <div className='flex flex-row justify-center gap-5 mt-5'>
          <ListView projets={projets} projet_actif={projet_actif} search={search} setActive={setActive} active_tags={active_tags} setProjets={setProjets} />
          <section className='flex flex-col gap-5'>
            <SearchView projets={projets} projet_actif={projet_actif} projet_tag={projet_tag} setProjet_tag={setProjet_tag} setSearch={setSearch} tags={tags} active_tags={active_tags} setActive_tags={setActive_tags} />
            <ProjectView projet_actif={projet_actif} projet_tag={projet_tag} setActive={setActive} setProjets={setProjets} projets={projets} tags={tags} />
          </section>
        </div>
      </main>

      <footer className='bg-main flex flex-row justify-around p-5 text-white'>
        <p className='font-bold'>Fait par GGX</p>
        <p className='font-bold'>Tout droits resevés</p>
      </footer>

    </>
  )
}

export default App
