import React, { useEffect } from 'react'
import Project from './components/project'
import { QueryClient,useSuspenseQuery,useMutation } from '@tanstack/react-query';
import { getItem } from './lib/api';
import { Spinner } from './components/ui/spinner';
const listView = ({ projets,projet_tag, setProjets, projet_actif_id, setActive_id, active_tags, search, intRef }) => {


  return (
    <>
      <div className='bg-white w-[250px] flex flex-col rounded-t-lg gap-15 border-main border overflow-auto'>
        <div className='bg-main flex justify-center items-center rounded-t-lg py-5'>
          <h3 className='text-white font-bold text-[25px]'>Projets</h3>
        </div>

        <div className='flex flex-col gap-0'>
    
          {projets.map(p => {

            const match_search = p.titre.toLowerCase().includes(search.toLowerCase()) || search.trim() === ''
            
            let projet_actif_tags=[]
            projet_tag.filter(pt=>p.id_projet===pt.projet_id).forEach(mt=>{projet_actif_tags.push(mt.libelle)})

            const match_tags = projet_actif_tags.length===0 || projet_actif_tags.some(pt=>active_tags.includes(pt)) || active_tags.length===0

            if(match_tags && match_search){
              return <Project key={p.id_projet} projet={p} setProjets={setProjets} projet_actif_id={projet_actif_id} setActive_id={setActive_id} />
            }
          })}
        </div>
      </div>
    </>

  )
}

export default listView