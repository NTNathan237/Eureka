import React, { useState } from 'react'
import { Tag } from 'lucide-react'

const tag = ({ tag, is_active, adding = false, searching = false, libelle = null, added_tags, setAdded_tags, setActive_tags, active_tags, clickable = false }) => {

    const [active, setActive] = useState(is_active)
    return (
        <>
            <span onClick={() => {
                if (active && adding) {

                    setAdded_tags(added_tags.filter(t => t !== tag.id_tag))
                    console.log(added_tags)
                    setActive(false)
                } else if (active && searching) {

                    setActive_tags(active_tags.filter(t => t !== tag.libelle))
                    setActive(false)
                } else if (!active && adding) {

                    setAdded_tags([...added_tags, tag.id_tag])
                    console.log(added_tags)
                    setActive(true)  
                } else if (!active && searching) {
                    setActive_tags([...active_tags, tag.libelle])

                    setActive(true)
                }
            }} className={`border border-main delay-50 flex flex-row justify-center items-center font-medium rounded-full mx-1 p-1 text-[10px] ${clickable ? 'cursor-pointer' : null}  ${active && clickable ? 'bg-main border-2 text-white' : 'bg-main/5 border-2 text-main'}`}><Tag size={15} fill='#064a8f' color={`${active && clickable ? 'white' : '#064a8f'}`} /> {libelle || tag.libelle}</span>

        </>
    )
}

export default tag