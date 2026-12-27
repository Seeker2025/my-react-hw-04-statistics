import { useState } from 'react';
// import { Start } from './Components/Start'

import './App.css'

import { CafeStatistics } from './Components/CafeStatistics/CafeStatistics';

export const App = () => {
  
  //  state = {
  //           good:     0,
  //           neutral:  0,
  //           bad:      0,
  //           }
  const arr = ['Good', 'Neutral', 'Bad'];

    const[ good, setGood ]       = useState(0);         
    const[ neutral, setNeutral ] = useState(0);         
    const[ bad, setBad ]         = useState(0);         

  const handleBtn = e => {
    const type = (e.target.textContent);
       
    // this.setState(prevState => {
    //   return {
    //     [type]: prevState[type] + 1,
    //   };
    // });

    switch(type){
        case 'Good':
          setGood(prevState => prevState + 1)  
        break;

        case 'Neutral':
          setNeutral(prevState => prevState + 1)  
        break;

        case 'Bad':
          setBad(prevState => prevState + 1)  
        break;
            }
    };     
  
  // keys = Object.keys(this.state);
   
  const countTotalFeedback = () =>{
      return [good, neutral, bad].reduce((acc, itm)=>(acc += itm), 0);
  } 
    
  const countPositiveFeedbackPercentage = () => {
    const res = ((good / countTotalFeedback())  * 100)
    return res ? res : 0; 
  }  

    const total = countTotalFeedback();
    const persent = countPositiveFeedbackPercentage().toFixed();
  return (

        <>
                  
                  <h2>Cafe Statistics on hooks</h2>

                  <CafeStatistics
                    good =    {good }
                    neutral = {neutral}
                    bad =     {bad}
                    handle =  {handleBtn}
                    total =   {total}
                    persent = {persent}
                    option =  {arr}
                    
                  />
                 
        </>
  )
};

export default App
