import { useEffect } from 'react';
import { Button, Form, Input, Select } from 'antd';
import { motion } from 'motion/react';
import style from '../Form/Form.module.css';

const UserForm = ({ step, setStep, userData, setUserData }) => {
  const [form] = Form.useForm();

  const prefixSelector = (
    <Form.Item name="prefix" noStyle>
      <Select style={{ width: 70 }}>
        <Select.Option value="33">+33</Select.Option>
        <Select.Option value="44">+44</Select.Option>
      </Select>
    </Form.Item>
  );

  useEffect(() => {
    form.setFieldsValue(userData);
  }, [form, userData]);

  const handleNext = async () => {
    try {
      const values = await form.validateFields();
      setUserData(values);
      if (step === 'st1') setStep('st2');
      else if (step === 'st2') setStep('st3');
      else if (step === 'st3') setStep('st4');
    } catch (errorInfo) {
      console.log('❌ Rejected:', errorInfo);
    }
  };

  return (
    <motion.div
      className={style.form_wrap}
      initial={{ x: 300, opacity: 0 }}       
      animate={{ x: 0, opacity: 1 }}         
      exit={{ x: 300, opacity: 0 }}         
      transition={{ type: 'spring', stiffness: 100, damping: 20, duration: 0.5 }}
    >
      <div className={style.text}>
        <h1>Personal info</h1>
        <h3>Please, provide your name, email address and phone number.</h3>
      </div>

      <Form form={form} layout="vertical" autoComplete="off" className={style.form_style}>
       
        <Form.Item
          name="name"
          label="Name"
          rules={[
            { required: true, message: 'Please enter your name' },
            { min: 2, message: 'Name must be at least 2 characters' },
            { pattern: /^[A-Za-z\s'-]+$/, message: 'Invalid value' },
          ]}
        >
          <Input placeholder="e.g. Stephen King" />
        </Form.Item>

      
        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: 'Please enter your email address' },
            { type: 'email', message: 'Please enter a valid email address' },
          ]}
        >
          <Input placeholder="e.g. stephenking@lorem.com" />
        </Form.Item>

        
        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            { required: true, message: 'Please enter your phone number' },
            { pattern: /^[0-9+\-() ]+$/, message: 'Please enter a valid phone number' },
            { len: 10, message: 'Incorrect number length' },
          ]}
        >
          <Input addonBefore={prefixSelector} style={{ width: '100%' }} placeholder="1234567890" />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                type="primary"
                style={{ backgroundColor: 'hsl(213, 96%, 18%)' }}
                onClick={handleNext}
              >
                Next Step
              </Button>
            </motion.div>
          </div>
        </Form.Item>
      </Form>
    </motion.div>
  );
};

export { UserForm };
