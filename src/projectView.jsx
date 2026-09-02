import React, { use, useEffect, useRef, useState } from 'react'
import { Button } from './components/ui/button'
import { Textarea } from './components/ui/textarea'
import Tag from './components/tag'
import { Separator } from './components/ui/separator'
import { ChartArea, Folder } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, } from './components/ui/dialog'
const etats = ["en_cours", "abandon", "fini", "en_attente"]

function formatter_date(date) {
    const dt = new Date(date)
    return dt.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}
const themes_etats = {
    en_attente: "text-black bg-gray-300",
    abandon: "text-[#AD0000] bg-red-300",
    en_cours: "text-main bg-blue-300",
    fini: "text-[#009600] bg-green-300",
};
const ecrit_etats = {
    "en_attente" :'En attente',
    "fini":'Fini',
    'abandon':'Abandon',
    "en_cours": 'En cours'
}

const projectView = ({ projets, projet_tag, projet_actif, setProjets }) => {
    let [etat, setEtat] = useState(null)
    const selRef = useRef(null)
    useEffect(() => {
        selRef.current.value = projet_actif.etat
        setEtat(projet_actif.etat)
    }, [projet_actif])


    return (
        <div className='bg-white w-[100%] h-[750px] border border-main rounded-t-lg flex flex-col p-5 items-baseline gap-5'>
            <h2 className={`text-main text-[20px] font-semibold`}>{projet_actif.titre}</h2>
            <select name="" ref={selRef} id="" className={`rounded-full w-[100px] text-[12px] p-0.5 font-medium ${themes_etats[etat]}`}
                onChange={(e) => {
                    setEtat(e.target.value)
                    setProjets(projets.with(projets.findIndex(p => projet_actif.id_projet === p.id_projet), {
                        ...projet_actif,
                        etat: e.target.value
                    }))
                }}
            >
                {etats.map(e => {
                    return <option value={e}>{ecrit_etats[e]}</option>
                })}
            </select>
            <div className='text-[12px] '>
                <p>Creation: <span className='text-main font-medium'>{formatter_date(projet_actif.date_creation)}</span></p>
                <p>Derniere mise à jour: <span className='text-main font-medium'>{formatter_date(projet_actif.date_modification)}</span></p>
            </div>
            <div className='flex flex-row gap-2.5 items-center justify-center'>
                {projet_tag.filter(pt=>pt.projet_id===projet_actif.id_projet).map(pt=>{
                    return <Tag libelle={pt.libelle} is_active={false} clickable={false} />
                })}
            </div>
            <h3 className='text-main font-medium text-[17px]'>Description</h3>
            <div className='bg-main/5 p-5 pb-7 py-3 w-[80%] text-main rounded-lg'>{projet_actif.description}</div>
            <div className='flex flex-row justify-between w-[90%]'>
                <h3 className='text-main font-medium text-[17px]'>Notes de travail</h3>
                <Dialog>
                    <DialogTrigger><Button variant='outline' className='bg-main/2 text-main border border-main'>Modifier</Button></DialogTrigger>
                    <DialogContent className={'bg-white/80'}>
                        <DialogHeader className={'text-main font-bold'}>Mise à jour du projet</DialogHeader>
                        <Textarea value={projet_actif.notes}></Textarea>
                        
                        <DialogFooter>
                            <DialogClose><Button>Annuler</Button></DialogClose>
                            <Button className={'bg-main text-white px-4 py-2 rounded-lg border border-main'}>Valider</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <Textarea className='bg-main/20 p-5 pb-7 py-3 w-[90%] text-main rounded-lg' value={projet_actif.notes}></Textarea>
            <div className='gap-5 flex self-center'>
                <Button variant='full' className={'bg-main text-white'} ><ChartArea color='white' />Analyser le projet</Button>
                <Button variant='outline' className={'bg-main/5 text-main border border-main'} ><Folder fill='#064a8f' />Ouvrir le dossier</Button>
            </div>
        </div>
    )

}

export default projectView