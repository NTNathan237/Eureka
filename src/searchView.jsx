import React, { useRef, useState } from 'react'
import { Input } from './components/ui/input'
import { Button } from './components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, } from './components/ui/dialog'
import { Textarea } from './components/ui/textarea'
import Tag from './components/tag'
import Etat from './components/etat'
import { Sheet,TagIcon } from 'lucide-react'
const etats = ['En cours','En attente','Fini','Abandon']

const searchView = ({ tags,active_tags,setActive_tags,search,setSearch }) => {
    const [etat_actif,setEtat] = useState("Tous")
    const ref=useRef(null)
    
    return (
        <div className='bg-white w-[700px] h-[150px] border border-main rounded-lg flex flex-row items-center gap-10 p-4'>

            <div className='flex flex-col gap-2.5 '>
                <input ref={ref} onInput={()=>{
                    setTimeout(()=>{},300)
                    setSearch(ref.current.value)
                }} className={'focus:border-main border bg-gray-100 border-main  p-2 rounded-full delay-200 h-[30px] w-[300px] placeholder-main'} placeholder='Chercher une idee...' />
                <div className='flex flex-row gap-2.5'>
                    {etats.map(e=>{
                        return <Etat  etat={e} etat_actif={etat_actif} setEtat={setEtat}  />
                    })}
                </div>
                <div className='flex flex-row gap-2.5 flex-wrap'>
                    <div className='flex flex-row gap-2.5'>
                            {tags.map(t => {
                                return <Tag tag={t} is_active={false} clickable={true} setActive_tags={setActive_tags} active_tags={active_tags}/>
                            })}
                        </div>
                </div>
            </div>
            <div className='flex flex-col gap-2.5 '>
                <Dialog>
                    <DialogTrigger><Button className={'bg-main text-white px-4 py-2 rounded-lg border border-main'} ><Sheet color='white' />Ajouter un projet</Button></DialogTrigger>

                    <DialogContent className={'bg-white/80'}>
                        <DialogHeader className={'text-main font-bold'}>Ajouter un projet</DialogHeader>
                        <Input placeholder='Titre du projet'></Input>
                        <Textarea placeholder="Description du projet"></Textarea>
                        <div className='flex flex-row gap-2.5'>
                            {tags.map(t => {
                                return <Tag tag={t} is_active={false} clickable={true}/>
                            })}
                        </div>
                        <DialogFooter>
                            <DialogClose><Button>Annuler</Button></DialogClose>
                            <Button className={'bg-main text-white px-4 py-2 rounded-lg border border-main'}>Ajouter</Button>
                        </DialogFooter>

                    </DialogContent>
                </Dialog>
                <Dialog>
                    <DialogTrigger><Button className={'border-main text-main border-main border bg-main/5 rounded-lg py-2 px-4'} ><TagIcon fill="#064a8f"/>Ajouter un tag</Button></DialogTrigger>

                    <DialogContent className={'bg-white/80'}>
                        <DialogHeader className={'text-main font-bold'}>Ajouter un tag</DialogHeader>
                        <Input placeholder='Libelle du tag'></Input>
                        <DialogFooter>
                            <DialogClose><Button>Annuler</Button></DialogClose>
                            <Button className={'bg-main text-white px-4 py-2 rounded-lg border border-main'}>Ajouter</Button>
                        </DialogFooter>

                    </DialogContent>
                </Dialog>
                
            </div>

        </div>
    )
}

export default searchView