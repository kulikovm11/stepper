import {useState} from 'react';

import style from '../Content/Content.module.css'
import { UserForm } from './Form/UserForm';
import { UserPlan } from './Plan/Plan';
import { Add_ons } from './Add-ons/Add-ons';
import { Finishing } from './Finish/Finishing';
import { Success } from './Success/Success';

const Content = ({step, setStep}) => {

  const [isConfirmed, setIsConfirmed] = useState(false)

  const [userData, setUserData] = useState({
  name: '',
  email: '',
  phone: '',
});

const [plan, setPlan] = useState('')
const [isYearly, setIsYearly] = useState(false);
const [addOn, setAddOn] = useState([])





  return (
    <div className={style.content_wrap}>
         {step==='st1'? <UserForm step={step} setStep={setStep} userData={userData} setUserData={setUserData}/>:null}
         {step==='st2'? <UserPlan step={step} setStep={setStep} plan={plan} setPlan={setPlan} isYearly={isYearly} setIsYearly={setIsYearly}/>:null}
         {step==='st3'? <Add_ons step={step} setStep={setStep} addOn={addOn} setAddOn={setAddOn}/>:null}
         {step==='st4'&& !isConfirmed? <Finishing step={step} setStep={setStep} setIsConfirmed={setIsConfirmed} plan={plan} isYearly={isYearly} addOn={addOn}/>:null}
         {isConfirmed? <Success setStep={setStep} setIsConfirmed={setIsConfirmed}/>:null}
    </div>
  );
};

export  {Content};