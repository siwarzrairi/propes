import React from 'react'
import players from './players (2)'
const PlayerListe = () => {
  return (
    <div className='container d-flex justify-contenter-center gap-5 align-items-center'>
      {
        players.map((player))=>{
            < playercard player={player} key={player.id}/>
        }
      }
    </div>
  )
}

export default PlayerListe
