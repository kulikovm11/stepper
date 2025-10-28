import * as motion from "motion/react-client"

import styles from '../Success/Success.module.css';



const Success = ({setStep,setIsConfirmed}) => {

  const handleReturn = () => {
    setStep('st1'); 
    setIsConfirmed(false)
  };

  return (
     <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
            }}
           
        >

            <div className={styles.success_wrap}>
              <img src='/images/icon-thank-you.svg' alt="Thank you!"  onClick={handleReturn} />
              <h1>Thank you!</h1>
              <p>Thanks for confirming your subscription! We hope you have fun using our platform. 
                If you even need support, please feel free to email us at support@loremgaming.com</p>
            </div>
      </motion.div>
   
  );
};

export  {Success};