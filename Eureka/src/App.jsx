import { useRef, useState, useContext, useEffect } from 'react'
import { Folder, Tag, Lightbulb, } from 'lucide-react'
import ListView from './listView'
import { Spinner } from './components/ui/spinner'
import SearchView from './searchView'
import ProjectView from './projectView'
import './App.css'
import { mockProjets, mockprojet_tag, mocktags } from './assets/mock'
import { QueryCache, QueryClient, QueryClientProvider, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { getItem } from './lib/api'


function App() {
  const { isLoading: isLoadingProjets, data: dataProjets, error: errorProjets, isSuccess: isSuccessProjets } = useQuery({
    queryKey: ["projet"],
    queryFn: () => getItem('projet'),
  });
  const { isLoading: isLoadingTag, data: dataTags, error: errorTags, isSuccess: isSuccessTags } = useQuery({
    queryKey: ['tag'],
    queryFn: () => getItem('tag'),
  })
  const { isLoading: isLoadingProjet_tag, data: dataProjet_tag, error: errorProjet_tag, isSuccess: isSuccessProjet_tag } = useQuery({
    queryKey: ["projet_tag"],
    queryFn: () => getItem('projet_tag'),
  })

  if (errorProjets || errorTags || errorProjet_tag) { console.error(errorProjets || errorTags || errorProjet_tag) }
  const [projets, setProjets] = useState([])
  const [active_tags, setActive_tags] = useState([])
  const [added_tags, setAdded_tags] = useState([])
  const [projet_tag, setProjet_tag] = useState([])
  const [search, setSearch] = useState('')
  const [tags, setTags] = useState([])
  const [projet_actif_id, setActive_id] = useState(null)

  useEffect(() => {
    if (isSuccessProjets) {
      setProjets(dataProjets)
    }
  }, [dataProjets, isSuccessProjets])

  useEffect(() => {
    if (isSuccessTags) {
      setTags(dataTags)
    }
  }, [dataTags, isSuccessTags])
  useEffect(() => {
    if (isSuccessProjet_tag) {
      setProjet_tag(dataProjet_tag)
    }
  }, [dataProjet_tag, isSuccessProjet_tag])


  return (
    <>
      <header className='flex flex-row justify-evenly items-center h-[80px] bg-white-500 text-lg relative top-0 bg-white '>
        <h1 className='text-main font-extrabold text-[40px] flex items-center flex-row'><Lightbulb color='#064A8F' size={30} /> Eureka</h1>
        <h2 className='text-main font-bold'>Bienvenue</h2>
      </header>

      <main className='bg-[#C4C2C2] w-[100%] flex flex-row gap-5 '>
        <aside className='bg-white w-[250px]'>
          <div className='relative left-0 top-[-80px] m-0 bg-main w-[250px] h-[80px]'></div>
        </aside>
        <div className='flex flex-row justify-center gap-5 mt-5'>
          <ListView projets={projets} projet_tag={projet_tag} projet_actif_id={projet_actif_id} search={search} setActive_id={setActive_id} active_tags={active_tags} setProjets={setProjets} />
          <section className='flex flex-col gap-5'>
            <SearchView projets={projets} setAdded_tags={setAdded_tags} added_tags={added_tags} projet_actif_id={projet_actif_id} projet_tag={projet_tag} setProjet_tag={setProjet_tag} setSearch={setSearch} tags={tags} active_tags={active_tags} setActive_tags={setActive_tags} />
            <ProjectView projet_actif_id={projet_actif_id} setAdded_tags={setAdded_tags} added_tags={added_tags} projet_tag={projet_tag} setActive_id={setActive_id} setProjets={setProjets} projets={projets} tags={tags} />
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
