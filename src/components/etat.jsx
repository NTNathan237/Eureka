import React, { useState } from 'react'

const etat = ({ etat, etat_actif,setEtat }) => {

    
    return (
        <span onClick={() => {
            if (etat_actif == etat) {
                setEtat(null)
            } else {
                setEtat(etat)
            }
        }} className={`border-main cursor-pointer text-main rounded-sm px-1.5 py-0.5  ${etat_actif===etat ? 'bg-main border-2 text-white' : 'bg-main/5 border-2 text-main'}`}>{etat}</span>
    )
}

export default etat