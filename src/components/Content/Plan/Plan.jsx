import { Card, Switch } from 'antd';
import style from '../Plan/Plan.module.css';
import { NavButtons } from '../NavButtons/NavButton';
import { motion } from 'motion/react';

const UserPlan = ({ step, setStep, plan, setPlan, isYearly, setIsYearly }) => {
  const handleSetPlan = (plan) => {
    setPlan(plan);
  };

  const handleSwitchChange = (checked) => {
    setIsYearly(checked);
  };

  const handleNext = () => {
    if (step === 'st2') setStep('st3');
  };

  const handleBack = () => {
    if (step === 'st2') setStep('st1');
  };

  return (
    <motion.div
      className={style.plan_wrap}
      initial={{ x: 300, opacity: 0 }}      
      animate={{ x: 0, opacity: 1 }}         
      exit={{ x: 300, opacity: 0 }}          
      transition={{ type: 'spring', stiffness: 100, damping: 20, duration: 0.5 }}
    >
      <div className={style.text}>
        <h1>Select your plan</h1>
        <h3>You have the option for monthly or yearly billing.</h3>
      </div>

      <div className={style.plan_info}>
        {['Arcade', 'Advanced', 'Pro'].map((p, index) => (
          <motion.div
            key={p}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.2, type: 'spring', stiffness: 100, damping: 20 }}
          >
            <Card
              size="small"
              className={`${style.card_style} ${plan === p ? style.card_active_style : ''}`}
              onClick={() => handleSetPlan(p)}
            >
              <img src={`/images/icon-${p.toLowerCase()}.svg`} alt={p} />
              <p style={{ fontWeight: 800, color: 'hsl(213, 96%, 18%)' }}>{p}</p>
              <p style={{ color: 'hsl(231, 11%, 63%)' }}>
                {isYearly
                  ? `$${p === 'Arcade' ? 90 : p === 'Advanced' ? 120 : 150}/yr`
                  : `$${p === 'Arcade' ? 9 : p === 'Advanced' ? 12 : 15}/mo`}
              </p>
              <p className={`${style.free_text} ${isYearly ? style.active : ''}`}>
                {isYearly ? '2 month free' : null}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className={style.month_or_year}>
        <span
          style={{ paddingRight: '15px', letterSpacing: '3px' }}
          className={!isYearly ? style.active_distance : ''}
        >
          Monthly
        </span>
        <Switch
          checked={isYearly}
          onChange={handleSwitchChange}
          className={style.customSwitch}
        />
        <span
          style={{ paddingLeft: '15px', letterSpacing: '3px' }}
          className={isYearly ? style.active_distance : ''}
        >
          Yearly
        </span>
      </div>

      <NavButtons handleBack={handleBack} handleNext={handleNext} isDisabled={plan} />
    </motion.div>
  );
};

export { UserPlan };
