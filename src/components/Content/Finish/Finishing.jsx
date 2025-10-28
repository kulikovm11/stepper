import { Card, Button, Divider } from 'antd';
import { motion } from 'motion/react';
import styles from '../Finish/Finishing.module.css';

const Finishing = ({ step, setStep, setIsConfirmed, plan, isYearly, addOn }) => {
  const handleConfirm = () => {
    setIsConfirmed(true);
  };

  const handleReturn = () => {
    setStep('st2');
  };

  const handleBack = () => {
    if (step === 'st4') setStep('st3');
  };

  const planPrices = {
    Arcade: 9,
    Advanced: 12,
    Pro: 15,
  };

  function priceSetter(plan, isYearly = false) {
    const basePrice = planPrices[plan] || 0;
    return isYearly ? basePrice * 10 : basePrice;
  }

  function calculateTotal(plan, isYearly, addOn = []) {
    const planPrice = priceSetter(plan, isYearly);
    const addOnTotal = addOn.reduce((acc, item) => acc + (isYearly ? item.price * 10 : item.price), 0);
    return planPrice + addOnTotal;
  }

  return (
    <div className={styles.finish_wrap}>
     
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.text}>
          <h1>Finishing up</h1>
          <h3>Double-check everything looks OK before confirming.</h3>
        </div>
      </motion.div>

   
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <Card className={styles.card_contain}>
          <div className={styles.card_header}>
            <div className={styles.header_title}>
              <span>{plan} ({isYearly ? 'Yearly' : 'Monthly'})</span>
              <a href="#" onClick={handleReturn}>Change</a>
            </div>
            <span>${priceSetter(plan, isYearly)}/{isYearly ? 'yr' : 'mo'}</span>
          </div>
          <Divider />
          {addOn.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.4 }}
              className={styles.items_list}
            >
              <div className={styles.pos_name}>
                <span>{item.name}</span>
              </div>
              <div className={styles.pos_price}>
                <span>+${item.price}/{isYearly ? 'yr' : 'mo'}</span>
              </div>
            </motion.div>
          ))}
        </Card>
      </motion.div>

    
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <div className={styles.total}>
          <span>Total ({isYearly ? 'per year' : 'per month'})</span>
          <span>${calculateTotal(plan, isYearly, addOn)}{isYearly ? '/yr' : '/mo'}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', paddingTop: '20px' }}>
          <Button type="text" onClick={handleBack}>
            Go Back
          </Button>
          <Button type="primary" style={{ backgroundColor: 'hsl(213, 96%, 18%)' }} onClick={handleConfirm}>
            Confirm
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export { Finishing };
