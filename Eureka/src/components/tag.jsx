import React, { useState } from 'react'
import { Tag, Trash2Icon } from 'lucide-react'
import { Button } from './ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, } from './ui/dialog'
import { deleteItem } from '../lib/api'
import { useQueryClient, useMutation } from '@tanstack/react-query'
const tag = ({ tag, is_active, adding = false, searching = false, libelle = null, added_tags, setAdded_tags, setActive_tags, active_tags, clickable = false }) => {

    const [active, setActive] = useState(is_active)
    const [isopen, setIsopen] = useState(false)


    const queryClient = useQueryClient()
    const deleteMutation = useMutation({
        mutationFn: () => deleteItem(tag.id_tag, "tag"),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tag'] })
            setIsopen(false)
        }

    })
    const handleDelete = () => {
        deleteMutation.mutate()
    }
    return (
        <div className={`flex items-center flex-row gap-0.5 border ${active && clickable ? 'bg-main border-2 text-white' : 'bg-main/5 border-2 text-main'} border-main delay-50 flex flex-row justify-center items-center font-medium rounded-full mx-1 p-1`}>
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
            }} className={` flex flex-row items-center text-[10px] ${clickable ? 'cursor-pointer' : null}  `}><Tag size={15} fill='#064a8f' color={`${active && clickable ? 'white' : '#064a8f'}`} /> {libelle || tag.libelle}</span>
            {searching ?
                <Dialog open={isopen} onOpenChange={setIsopen}>
                    <DialogTrigger>
                        <Trash2Icon color='crimson' onClick={() => setIsopen(true)} className='cursor-pointer ' size={12} />
                    </DialogTrigger>
                    <DialogContent className={'bg-white/80'}>
                        {


                            <>
                                <DialogHeader className={'text-main font-bold'}>Supprimer un tag</DialogHeader>

                                <DialogDescription>Etes vous sur de vouloir supprimer ce tag ?</DialogDescription>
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
                : null}
        </div>
    )
}

export default tag