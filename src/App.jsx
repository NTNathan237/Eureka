import { useState } from 'react'
import { Lightbulb, Clock3 } from 'lucide-react'
import ListView from './listView'
import SearchView from './searchView'
import ProjectView from './projectView'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import { getItem } from './lib/api'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTrigger } from './components/ui/dialog'
import { Button } from './components/ui/button'


function App() {

  function useItemQuery(item) {
    const { data, error } = useQuery({
      queryKey: [item],
      queryFn: () => getItem(item),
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

  const [isopen, setOpen] = useState(false)


  return (
    <>
      <header className='flex flex-row justify-evenly items-center h-[80px] bg-white-500 text-lg relative top-0 bg-white '>
        <h1 className='text-main font-extrabold text-[40px] flex items-center flex-row'><Lightbulb color='#064A8F' size={30} /> Eureka</h1>
        <h2 className='text-main font-bold'>Bienvenue cher utilisateur</h2>
      </header>

      <main className='bg-[#C4C2C2] w-[100%] flex flex-row gap-5 '>
        <aside className='bg-white w-[250px] flex flex-col'>
          <div className='relative left-0 top-[-80px] m-0 bg-main w-[250px] h-[80px]'></div>
          <div className='flex flex-col justify-baseline items-baseline gap-2.5'>
            <div onClick={()=>setOpen(true)} className='flex flex-row items-center w-[90%] cursor-pointer rounded-r-lg py-2.5 justify-center gap-2.5 bg-white text-main font-bold'><Clock3 color='white' fill='#064A8F' size={25} />Kairos</div>
            <div className='flex flex-row items-center w-[90%] rounded-r-lg py-2.5 cursor-pointer justify-center gap-2.5 bg-main text-white font-bold'><Lightbulb color='white' fill='white'></Lightbulb>Eureka</div>
          </div>
          <Dialog open={isopen}>
            <DialogContent className={'bg-white/80'} showCloseButton={false}>
              <DialogHeader className={'text-main font-bold'}>Soon...</DialogHeader>
              <DialogDescription>Bientot disponible.........</DialogDescription>
              <DialogFooter>
                <DialogClose className={'bg-main text-white border-0 rounded-md'} onClick={() => setOpen(false)}><Button>Retour</Button></DialogClose>
              </DialogFooter>
            </DialogContent> 

          </Dialog>
        </aside>
        <div className='flex flex-row justify-center gap-5 mt-5'>
          <ListView projets={projets} projet_tag={projet_tag} projet_actif_id={projet_actif_id} search={search} setActive_id={setActive_id} active_tags={active_tags} />
          <section className='flex w-[900px] flex-col gap-5'>
            <SearchView setAdded_tags={setAdded_tags} added_tags={added_tags} setSearch={setSearch} tags={tags} active_tags={active_tags} setActive_tags={setActive_tags} />
            <ProjectView projet_actif_id={projet_actif_id} setAdded_tags={setAdded_tags} added_tags={added_tags} projet_tag={projet_tag} projets={projets} tags={tags} />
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
