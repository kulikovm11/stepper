import { useState, useEffect } from 'react';
import { Card, Checkbox } from 'antd';
import styles from '../Add-ons/Add-ons.module.css';
import { NavButtons } from '../NavButtons/NavButton';
import { motion } from 'motion/react';

const Add_ons = ({ step, setStep, addOn, setAddOn }) => {
  const [checkedCards, setCheckedCards] = useState({
    card1: false,
    card2: false,
    card3: false,
  });

  const handleNext = () => {
    if (step === 'st3') setStep('st4');
  };

  const handleBack = () => {
    if (step === 'st3') setStep('st2');
  };

  const onChange = (cardKey) => {
    setCheckedCards((prev) => ({
      ...prev,
      [cardKey]: !prev[cardKey],
    }));
  };

  useEffect(() => {
    if (addOn.length) {
      setCheckedCards({
        card1: addOn.some(item => item.name === 'Online service'),
        card2: addOn.some(item => item.name === 'Larger storage'),
        card3: addOn.some(item => item.name === 'Customizable Profile'),
      });
    }
  }, []);

  useEffect(() => {
    const selected = [];
    if (checkedCards.card1) selected.push({ name: 'Online service', price: 1 });
    if (checkedCards.card2) selected.push({ name: 'Larger storage', price: 2 });
    if (checkedCards.card3) selected.push({ name: 'Customizable Profile', price: 2 });
    setAddOn(selected);
  }, [checkedCards, setAddOn]);

  const cardsData = [
    {
      key: 'card1',
      title: 'Online service',
      description: 'Access to multiplayer games',
      price: 1,
    },
    {
      key: 'card2',
      title: 'Larger storage',
      description: 'Extra 1TB of cloud save',
      price: 2,
    },
    {
      key: 'card3',
      title: 'Customizable Profile',
      description: 'Custom theme on your profile',
      price: 2,
    },
  ];

  return (
    <div className={styles.add_wrap}>
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.text}>
        <h1>Pick add-ons</h1>
        <h3>Add-ons help enhance your gaming experience.</h3>
      </div>
      </motion.div>
      

      <div className={styles.cards_wrap}>
        {cardsData.map((card, index) => (
          <motion.div
            key={card.key}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.2, type: 'spring', stiffness: 100, damping: 20 }}
          >
            <Card
              className={`${styles.card} ${checkedCards[card.key] ? styles.active_card : ''}`}
            >
              <div className={styles.check}>
                <Checkbox
                  onChange={() => onChange(card.key)}
                  checked={checkedCards[card.key]}
                />
              </div>

              <div className={styles.preferences}>
                <span
                  style={{ color: 'hsl(213, 96%, 18%)', fontWeight: 600, fontSize: '18px' }}
                >
                  {card.title}
                </span>
                <span style={{ color: 'hsl(231, 11%, 63%)' }}>{card.description}</span>
              </div>

              <div className={styles.worth}>
                <span style={{ color: 'hsl(243, 100%, 62%)' }}>+${card.price}/mo</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

       <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
          <NavButtons handleBack={handleBack} handleNext={handleNext} isDisabled={addOn} />
      </motion.div>

      
    </div>
  );
};

export { Add_ons };
