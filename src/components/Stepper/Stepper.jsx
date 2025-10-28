import * as m from "motion/react-m"
import { LazyMotion, domAnimation } from "motion/react"


import style from '../Stepper/Stepper.module.css';

const Stepper = ({ step }) => {
  const steps = [
    { id: 'st1', title: 'STEP 1', subtitle: 'YOUR INFO' },
    { id: 'st2', title: 'STEP 2', subtitle: 'SELECT PLAN' },
    { id: 'st3', title: 'STEP 3', subtitle: 'ADD-ONS' },
    { id: 'st4', title: 'STEP 4', subtitle: 'SUMMARY' },
  ];

  return (
    <div className={style.container}>
      <div className={style.steps_wpar}>
         <LazyMotion features={domAnimation}>
        {steps.map((s, index) => (
       
          <m.div
            key={s.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: index * 0.5, 
              scale: { type: "spring", bounce: 0.5, duration: 0.4 },
            }}
          >
            <div className={style.step} id={s.id}>
              <div className={`${style.step_num} ${step === s.id ? style.active_step : ''}`}>
                {index + 1}
              </div>
              <div className={style.step_description}>
                <span>{s.title}</span>
                <span>{s.subtitle}</span>
              </div>
            </div>
          </m.div>
        ))}
        </LazyMotion>
      </div>
    </div>
  );
};

export { Stepper };
