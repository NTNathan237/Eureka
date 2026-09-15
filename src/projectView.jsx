import { useEffect, useState } from 'react'
import { Button } from './components/ui/button'
import { Textarea } from './components/ui/textarea'
import Tag from './components/tag'
import { Spinner } from './components/ui/spinner'
import { ChartArea, Folder, Check } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from './components/ui/dialog'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { selectionnerDossier, updateEtatProjet, ouvrirDossier } from './lib/api'
import { projetSchema } from './lib/zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { updateProjet } from './lib/api'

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
    "en_attente": 'En attente',
    "fini": 'Fini',
    'abandon': 'Abandon',
    "en_cours": 'En cours'
}

const ProjectView = ({ projets, projet_tag, setAdded_tags, added_tags, tags, projet_actif_id }) => {
    const projet_actif = projets.find(p => p.id_projet === projet_actif_id)
    const projet_tags = projet_tag.filter(pt => pt.projet_id === projet_actif_id)
    const { register, reset, handleSubmit, formState, setValue, } = useForm({ resolver: zodResolver(projetSchema) })

    let [etat, setEtat] = useState("en_attente")
    let [nouveau, setNouveau] = useState(false)
    let [info, setInfo] = useState({ err: null, isopen: false })


    const queryClient = useQueryClient()
    const updateEtatmutation = useMutation({
        mutationFn: () => updateEtatProjet(projet_actif_id, etat),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projet'] });
        }

    })
    const updateProjetMutation = useMutation({
        mutationFn: (data) => updateProjet(projet_actif_id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projet'] })
            queryClient.invalidateQueries({ queryKey: ['projet_tag'] })
        }
    })
    const dossiermutation = useMutation({
        mutationFn: () => selectionnerDossier(projet_actif_id),
        onError: (err) => { alert(err + "\nPS: Cette fonctionnalité ne fonctionne qu'avec le powershell de Windows pour l'instant") },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projet'] })
        }
    })
    const ouvrirDossierMutation = useMutation({
        mutationFn: () => ouvrirDossier(projet_actif_id),
        onError: (err) => {
            console.error(`Erreur lors de l'ouverture du dossier ${err}`)
        }
    })
    const handleDossierMutation = () => {
        dossiermutation.mutate()
    }

    const handleUpdate = () => {
        updateEtatmutation.mutate()
    }
    const handleUpdateProjet = (data) => {
        setNouveau(true)
        setAdded_tags([])
        updateProjetMutation.mutate(data)
        reset()
    }

    useEffect(() => {
        if (projet_actif) {
            setEtat(projet_actif.etat)
        }
    }, [projet_actif, projet_tag])


    useEffect(() => {
        try {
            setValue('tags', added_tags.join(','))
            setValue('etat', etat)
        } catch (err) {
            console.log(err)
        }
    }, [added_tags])

    useEffect(() => {
        setNouveau(false)
    }, [formState.isSubmitted])


    return (

        <>
            {projet_actif ?
                <div className='bg-white w-[100%] h-[750px] border border-main rounded-t-lg flex flex-col p-10 items-baseline gap-5'>
                    <h2 className={`text-main text-[20px] font-semibold`}>{projet_actif.titre}</h2>
                    <select value={etat} className={`rounded-full w-[100px] text-[12px] p-0.5 font-medium ${themes_etats[etat]}`}
                        onChange={(e) => {
                            setEtat(e.target.value)
                            handleUpdate()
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
                    <div className='flex flex-row gap-2.5 w-[50%] items-baseline flex-wrap justify-baseline'>
                        {projet_tags.map(t => {

                            return <Tag libelle={t.libelle} adding={false} clickable={false} />
                        })}
                    </div>
                    <h3 className='text-main font-medium text-[17px]'>Description</h3>
                    <div className='p-2.5 pb-7 w-[80%] text-main rounded-lg'>{projet_actif.description}</div>
                    <div className='flex flex-row justify-between w-[90%]'>
                        <h3 className='text-main font-medium text-[17px]'>Notes de travail</h3>

                        <Dialog open={nouveau} >
                            <DialogTrigger><Button onClick={() => setNouveau(true)} variant='outline' className='bg-main/2 text-main border border-main'>Modifier</Button></DialogTrigger>

                            <DialogContent className={'bg-white/80'}>
                                <DialogHeader className={'text-main font-bold'}>Mise à jour du projet</DialogHeader>
                                <form onSubmit={handleSubmit((data) => handleUpdateProjet(data))} className='mb-5 bg-whitesmoke gap-2.5 flex flex-col'>
                                    {formState.isSubmitting ?
                                        <>
                                            <div className='flex flex-row gap-2.5 text-[20px] font-bold '>
                                                <Spinner className={'size-10 text-main'} />
                                                <span>Chargement en cours.....</span>
                                            </div>
                                            <DialogFooter>
                                                <DialogClose><Button>Annuler</Button></DialogClose>
                                                <Button type='submit' disabled={formState.isSubmitting} className={'bg-main text-white px-4 py-2 rounded-lg border border-main'} >Ajouter</Button>
                                            </DialogFooter>
                                        </>
                                        :
                                        formState.isSubmitSuccessful && !nouveau ?
                                            <div className='flex flex-row gap-2.5 text-[20px] font-bold '>
                                                <Check className={'size-10 text-main'} />
                                                <span>Modification effectuée</span>
                                            </div>
                                            :
                                            <>
                                                <input placeholder='Titre du projet' className='border-black p-1 border rounded-lg' defaultValue={projet_actif.titre} {...register('titre')} />
                                                {formState.errors.titre && <div>{formState.errors.titre}</div>}
                                                <Textarea {...register('description')} placeholder="Description du projet" className={'border-black'} defaultValue={projet_actif.description}></Textarea>
                                                {formState.errors.description && <div>{formState.errors.description}</div>}
                                                <Textarea {...register('notes')} placeholder="Notes de travail" className={'border-black'} defaultValue={projet_actif.notes}></Textarea>


                                                <div className='flex flex-row gap-2.5 flex-wrap'>
                                                    {tags.map(t => {
                                                        return <Tag tag={t} adding={true} searching={false} added_tags={added_tags} setAdded_tags={setAdded_tags} clickable={true} />
                                                    })}

                                                </div>
                                                {formState.errors.tags ? <div>{`${formState.errors.tags.message}`}</div> : null}

                                                <DialogFooter>
                                                    <DialogClose><Button>Annuler</Button></DialogClose>
                                                    <Button type='submit' className={'bg-main text-white px-4 py-2 rounded-lg border border-main'}>Modifier</Button>
                                                </DialogFooter>
                                            </>
                                    }
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                    <Textarea className='bg-main/20 p-5 pb-7 py-3 w-[90%] text-main rounded-lg' value={projet_actif.notes}></Textarea>
                    <div className='gap-5 flex self-center'>
                        <Button variant='full' disabled title="Bientôt disponible" className={'bg-main text-white'} ><ChartArea color='white' />Analyser le projet</Button>
                        {projet_actif.chemin_dossier ?
                            <>
                                <Button variant='outline' onClick={() => ouvrirDossierMutation.mutate()} className={'bg-main text-white border border-main'} ><Folder color='white' fontWeight={50} />Ouvrir le dossier</Button>
                                <Button variant='outline' onClick={handleDossierMutation} className={'bg-main/5 text-main border border-main'} ><Folder fill='#064a8f' />Modifier le dossier</Button>
                            </>
                            :
                            <Button variant='outline' onClick={handleDossierMutation} className={'bg-main/5 text-main border border-main'} ><Folder fill='#064a8f' />Selectionner le dossier</Button>
                        }
                    </div>
                </div>
                : <div className='bg-white w-[100%] h-[750px] border border-main rounded-t-lg flex flex-col p-5 items-center gap-5'>
                    <h2 className='text-main font-semibold mt-5'>Veuillez selectionner un projet</h2>
                </div>
            }
        </>
    )

}

export default ProjectView