import React, { useEffect } from 'react'
import Project from './components/project'
const listView = ({ projets, setProjets, projet_actif, setActive, active_tags, search, intRef }) => {
  return (
    <>
      <div className='bg-white w-[250px] flex flex-col rounded-t-lg gap-15 border-main border overflow-auto'>
        <div className='bg-main flex justify-center items-center rounded-t-lg py-5'>
          <h3 className='text-white font-bold text-[25px]'>Projets</h3>
        </div>

        <div className='flex flex-col gap-0'>

          {projets.map(p => {
            if (active_tags.length === 0 && search === '') {

              return <Project key={p.id} projet={p} setProjets={setProjets} projet_actif={projet_actif} setActive={setActive} />

            } else if (active_tags.some(t => p.tags.split(',').includes(t)) && p.titre.toLowerCase().includes(search)) {

              return <Project key={p.id} projet={p} setProjets={setProjets} projet_actif={projet_actif} setActive={setActive} />

            } else if (active_tags.some(t => p.tags.split(',').includes(t)) && !p.titre.toLowerCase().includes(search)) {

              return <Project key={p.id} projet={p} setProjets={setProjets} projet_actif={projet_actif} setActive={setActive} />

            } else if (p.titre.toLowerCase().includes(search) && !active_tags.some(t => p.tags.split(',').includes(t))) {

              return <Project key={p.id} projet={p} setProjets={setProjets} projet_actif={projet_actif} setActive={setActive} />
            }
          })}
        </div>
      </div>
    </>

  )
}

export default listView