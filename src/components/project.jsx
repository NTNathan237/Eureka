import React from 'react'
import { Trash2Icon } from 'lucide-react'

const themes_etat = {
    "en_attente": 'bg-gray-500',
    "fini": "bg-green-500",
    "abandon": 'bg-red-500',
    "en_cours": 'bg-blue-500'
}

const ecrit_etats = {
    "en_attente" :'En attente',
    "fini":'Fini',
    'abandon':'Abandon',
    "en_cours": 'En cours'
}

const project = ({ projet_actif_id, projet, setActive_id, projets, setProjets, active_tags }) => {
    return (
        <>
            <div className={`p-2 py-2.5 border-main border-y flex flex-row justify-between items-center ${projet_actif_id === projet.id_projet ? 'bg-main/20 border-l-[3px]' : 'bg-main/5'}`} onClick={() => {
                setActive_id(projet.id_projet)
            }}>
                <div>
                    <h3 className='text-main text-[18px] font-medium'>{projet.titre}</h3>
                    <div className='flex flex-row gap-2 items-center'>
                        <div className={`w-2 h-2 rounded-full ${themes_etat[projet.etat || 'en_attente']}`}></div>
                        <span>{ecrit_etats[projet.etat || 'en_attente']}</span>
                    </div>
                </div>
                <Trash2Icon color='crimson' className='cursor-pointer' size={20} onClick={() => { alert("yes") }} />
            </div>
        </>
    ) 
}

export default project