
import React, { useState } from 'react'
import './CapStone.css'
import { languages } from './languages.js'
import clsx from 'clsx'

const Capstone = () => {

  const[currentword,setCurrentword] = useState("react")
  const[guess,setGuess] = useState([])
  console.log(guess)

  const displayWord = currentword.split("").map( (word , index) =>(
    <span key={index}>
       {guess.includes(word) ? word.toUpperCase():""}
       </span>
  ) )


  const languageElements = languages.map( lang =>{

    const style = {
      backgroundColor: lang.backgroundColor,
      color : lang.color
    }

    return(
      <span
       className='list-container'
       style={style}
       key={lang.name}
       >
        { lang.name }
      </span>
    )
  } )

  const alphabets ="abcdefghijklmnopqurstuvwxyz";

  const keyboardElements = alphabets.split("").map( (letter , index) => {
     const isGuessed = guess.includes(letter)
     const isCorrect = isGuessed && currentword.includes(letter)
     const isWrong = isGuessed && !currentword.includes(letter)
     const clasName =clsx({
        correct: isCorrect,
        wrong :isWrong
     })
    
     
    return(
    <button
      className={clasName}
     onClick={()=>addLetter(letter)} 
    key={index}
    >
      {letter.toUpperCase()}
    </button>
  )
})

   function addLetter(letter){
      setGuess(
        preletter => preletter.includes(letter) ? preletter :
        [ ...preletter, letter ]
      )
   }

  return (
    <main>
       <header>
        <h1>Assembly EndGame</h1>
        <p>Guess the word within 8 attempts to keep the programming language Asembly</p>
       </header>

      <section className='game-status'>
        <h2>You Win </h2>
        <p>well done 🎉</p>
      </section>
      <div className="language-list">
          {languageElements}
      </div>
      <section className='display-element'>
        {displayWord}
      </section>
      <section className='keyboard'>
        {keyboardElements}
      </section>
    </main>

  )
}

export default Capstone  