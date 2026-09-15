import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Check, Sheet, TagIcon, } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import Tag from './components/tag'
import { Button } from './components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger, } from './components/ui/dialog'
import { Spinner } from './components/ui/spinner'
import { Textarea } from './components/ui/textarea'
import { createProject, createTag } from './lib/api'
import { projetSchema, tagSchema } from './lib/zod'


const SearchView = ({ tags, active_tags, added_tags, setAdded_tags, setActive_tags, setSearch }) => {
    const TagForm = useForm({ resolver: zodResolver(tagSchema) })
    const ProForm = useForm({ resolver: zodResolver(projetSchema) })

    const ref = useRef(null)
    let [nouveauP, setNouveauP] = useState(false)
    let [nouveauT, setNouveauT] = useState(false)
    const queryClient = useQueryClient()

    const createProjetMutation = useMutation({
        mutationFn: (data) => createProject(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projet'] })
            queryClient.invalidateQueries({ queryKey: ['projet_tag'] })
            setNouveauP(false)
            ProForm.reset()
        }
    })

    const createTagMutation = useMutation({
        mutationFn: (data) => createTag(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tag'] })
            setNouveauT(false)
            TagForm.reset()
        }
    })

    const SubmitProjet = (data) => {
        createProjetMutation.mutate(data)
    }
    const SubmitTag = (data) => {
        createTagMutation.mutate(data)
    }

    useEffect(() => {
        try {
            if (added_tags) {
                ProForm.setValue('tags', added_tags.join(','))
                ProForm.setValue('notes', '')
                ProForm.setValue('etat', 'en_attente')
            }


        } catch (err) {
            console.log(err)
        }
    }, [added_tags, nouveauP])

    return (
        <div className='bg-white w-[900px] h-[150px] border border-main rounded-lg flex flex-row items-center gap-10 p-4'>

            <div className='flex flex-col gap-5 w-[500px]'>
                <input ref={ref} onInput={() => {
                    setTimeout(() => { setSearch(ref.current.value) }, 300)

                }} className={'focus:border-main border bg-gray-100 border-main  p-2 rounded-full delay-200 h-[30px] w-[500px] placeholder-main'} placeholder='Chercher une idee...' />


                <div className='flex flex-row gap-2.5 w-[300px] flex-wrap'>
                    {tags ?
                        tags.map(t => {
                            return <Tag key={t.id_tag} tag={t} searching={true} adding={false} clickable={true} setActive_tags={setActive_tags} active_tags={active_tags} />
                        }) :
                        <div>
                            Aucun tag pour l'instant......
                        </div>
                    }

                </div>

            </div>
            <div className='flex flex-col gap-2.5 '>
                <Dialog open={nouveauP} onOpenChange={setNouveauP}>
                    <DialogTrigger asChild>
                        <Button className="flex bg-main rounded-lg flex-row gap-1 items-center px-3 py-2 text-white font-semibold border border-main">
                            <Sheet color="white" />
                            <span className="">Ajouter un projet</span>
                        </Button>
                    </DialogTrigger>

                    <DialogContent className="bg-white/80">
                        <DialogHeader className="text-main font-bold">Ajouter un projet</DialogHeader>


                        <form onSubmit={ProForm.handleSubmit(SubmitProjet)} className="mb-5 bg-whitesmoke gap-2.5 flex flex-col">
                            {ProForm.formState.isSubmitting ? (
                                <>
                                    <div className="flex flex-row gap-2.5 text-[20px] font-bold">
                                        <Spinner className="size-10 text-main" />
                                        <span>Chargement en cours.....</span>
                                    </div>
                                    <DialogFooter>

                                        <DialogClose asChild>
                                            <Button type="button">Annuler</Button>
                                        </DialogClose>
                                        <Button type="submit" disabled={ProForm.formState.isSubmitting} className="bg-main text-white px-4 py-2 rounded-lg border border-main">
                                            Ajouter
                                        </Button>
                                    </DialogFooter>
                                </>
                            ) : ProForm.formState.isSubmitSuccessful && !nouveauP ? (
                                <div className="flex flex-row gap-2.5 text-[20px] font-bold">
                                    <Check className="size-10 text-main" />
                                    <span>Ajout effectué</span>
                                </div>
                            ) : (
                                <>
                                    <input placeholder="Titre du projet" className="border-black p-1 border rounded-lg" {...ProForm.register('titre')} />
                                    {ProForm.formState.errors.titre ? <div className="text-red-500">{ProForm.formState.errors.titre.message}</div> : null}

                                    <Textarea {...ProForm.register('description')} placeholder="Description du projet" className="border-black" />
                                    {ProForm.formState.errors.description ? <div className="text-red-500">{ProForm.formState.errors.description.message}</div> : null}

                                    <div className="flex flex-row gap-2.5 flex-wrap">
                                        {tags.map((t) => (
                                            <Tag key={t.id_tag} tag={t} adding={true} searching={false} active_tags={active_tags} setActive_tags={setActive_tags} added_tags={added_tags} setAdded_tags={setAdded_tags} clickable={true} />
                                        ))}
                                    </div>
                                    {ProForm.formState.errors.tags ? <div className="text-red-500">{`${ProForm.formState.errors.tags.message}`}</div> : null}

                                    <DialogFooter>

                                        <DialogClose asChild>
                                            <Button type="button" onClick={() => setNouveauP(false)}>
                                                Annuler
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" className="bg-main text-white px-4 py-2 rounded-lg border border-main">
                                            Ajouter
                                        </Button>
                                    </DialogFooter>
                                </>
                            )}
                        </form>
                    </DialogContent>
                </Dialog>

                <Dialog open={nouveauT} onOpenChange={setNouveauT}>
                    <DialogTrigger asChild>
                        <Button className="border-main text-main border bg-main/5 rounded-lg py-2 px-4">
                            <TagIcon fill="#064a8f" />
                            Ajouter un tag
                        </Button>
                    </DialogTrigger>

                    <DialogContent className="bg-white/80">
                        <DialogHeader className="text-main font-bold">Ajouter un tag</DialogHeader>

                        <form onSubmit={TagForm.handleSubmit(SubmitTag)} className="flex flex-col gap-4">
                            {TagForm.formState.isSubmitting ? (
                                <>
                                    <div className="flex flex-row items-center gap-2.5 text-[20px] font-bold bg-main/10 p-4 rounded-lg">
                                        <Spinner className="size-10 text-main" />
                                        <span>Chargement en cours.....</span>
                                    </div>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="button">Annuler</Button>
                                        </DialogClose>
                                        <Button type="submit" disabled className="bg-main text-white px-4 py-2 rounded-lg border border-main">
                                            Ajouter
                                        </Button>
                                    </DialogFooter>
                                </>
                            ) : TagForm.formState.isSubmitSuccessful ? (
                                <div className="flex flex-row items-center gap-2.5 text-[20px] font-bold p-4">
                                    <Check className="size-10 text-main" />
                                    <span>Ajout effectué</span>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-col gap-1">
                                        <input
                                            placeholder="Libelle du tag"
                                            className="bg-whitesmoke p-2 border border-black rounded-lg"
                                            {...TagForm.register('libelle')}
                                        />
                                        {TagForm.formState.errors.libelle && (
                                            <p className="text-red-500 text-sm">{TagForm.formState.errors.libelle.message}</p>
                                        )}
                                    </div>

                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="button" onClick={() => setNouveauT(false)}>
                                                Annuler
                                            </Button>
                                        </DialogClose>
                                        <Button type="submit" className="bg-main text-white px-4 py-2 rounded-lg border border-main">
                                            Ajouter
                                        </Button>
                                    </DialogFooter>
                                </>
                            )}
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}

export default SearchView