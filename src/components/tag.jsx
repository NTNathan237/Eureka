import React, { useState } from 'react'
import { Tag } from 'lucide-react'

const tag = ({ tag, is_active,adding=false,libelle=null,added_tags,setAdded_tags, setActive_tags, active_tags, clickable = false }) => {

    const [active, setActive] = useState(is_active)
    return (
        <>
            <span onClick={() => {
                if (active == true && adding) {
                    setActive_tags(active_tags.filter(t=>t.id_tag!==tag.id_tag))
                    setActive(false)
                } else {
                    setActive_tags([...active_tags, tag])
                    setActive(true)
                }
            }} className={`border border-main delay-50 flex flex-row justify-center items-center font-medium rounded-full mx-1 p-1 text-[10px] ${clickable ? 'cursor-pointer' : null}  ${active && clickable ? 'bg-main border-2 text-white' : 'bg-main/5 border-2 text-main'}`}><Tag size={15} fill='#064a8f' color={`${active && clickable ? 'white' : '#064a8f'}`} /> {libelle || tag.libelle}</span>

        </>
    )
}

export default tag