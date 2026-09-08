import React, { useState } from 'react'
import { Check, Trash2Icon } from 'lucide-react'
import { Button } from './ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, } from './ui/dialog'
import { deleteItem } from '../lib/api'
import { useQueryClient, useMutation } from '@tanstack/react-query'
const themes_etat = {
    "en_attente": 'bg-gray-500',
    "fini": "bg-green-500",
    "abandon": 'bg-red-500',
    "en_cours": 'bg-blue-500'
}

const ecrit_etats = {
    "en_attente": 'En attente',
    "fini": 'Fini',
    'abandon': 'Abandon',
    "en_cours": 'En cours'
}

const Project = ({ projet_actif_id, projet, setActive_id, }) => {

    const [isopen, setIsopen] = useState(false)

    const queryClient = useQueryClient()
    const deleteMutation = useMutation({
        mutationFn: () => deleteItem(projet.id_projet, "projet"),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projet_tag'] })
            queryClient.invalidateQueries({ queryKey: ['projet'] })
            setIsopen(false)
        }

    })
    const handleDelete = () => {
        deleteMutation.mutate()
    }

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

                <Dialog open={isopen} onOpenChange={setIsopen}>
                    <DialogTrigger>
                        <Trash2Icon color='crimson' onClick={() => setIsopen(true)} className='cursor-pointer' size={20} />
                    </DialogTrigger>
                    <DialogContent className={'bg-white/80'}>
                        {deleteMutation.isSuccess ?
                            <>
                                <div className='flex flex-row gap-2.5 text-[20px] font-bold '>
                                    <Check className={'size-10 text-main'} />
                                    <span>Suppression effectué</span>
                                    <Button className={'bg-main text-white px-4 py-2 rounded-lg border border-main'} onClick={() => setIsopen(false)}>Fermer</Button>
                                </div>
                            </>
                            :
                            <>
                                <DialogHeader className={'text-main font-bold'}>Supprimer un projet</DialogHeader>

                                <DialogDescription>Etes vous sur de vouloir supprimer ce projet ?</DialogDescription>
                                <DialogFooter>
                                    <DialogClose><Button onClick={() => setIsopen(false)}>Annuler</Button></DialogClose>
                                    <Button className={'bg-red-800 text-white px-4 py-2 rounded-lg border border-red-800'}
                                        onClick={handleDelete}
                                        disabled={deleteMutation.isPending}
                                    >{deleteMutation.isPending ? 'Suppression...' : 'Supprimer'}</Button>
                                </DialogFooter>
                            </>
                        }
                    </DialogContent>
                </Dialog>
            </div>

        </>
    )
}

export default Project