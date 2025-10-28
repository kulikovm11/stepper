
import { Button} from 'antd';


const NavButtons = ({handleBack,handleNext,isDisabled}) => {
  return (
     <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          paddingTop: '20px',
        }}
      >
        <Button type="text" onClick={handleBack}>
          Go Back
        </Button>
        <Button
          type="primary"
          style={{ backgroundColor: 'hsl(213, 96%, 18%)' }}
          onClick={handleNext}
          disabled={!isDisabled.length}
        >
          Next Step
        </Button>
      </div>
  );
};

export  {NavButtons};