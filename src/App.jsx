import {useState} from 'react';

import './App.css'
import { Stepper } from './components/Stepper/Stepper'
import {Content} from './components/Content/Content'

const App = () => {
 const [step, setStep] = useState('st1');

  return (
    <div className='wrapper'>
       <Stepper step={step}/>
       <Content step={step} setStep={setStep}/>
    </div>
  )
}

export {App}
