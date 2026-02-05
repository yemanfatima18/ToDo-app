import './toggleSwitch.css';
import{useState} from 'react';

export const ToggleSwitch = () => {

    const[isOn,setOn] = useState(false);
    
    const handleToggleSwitch = () => {
        setOn(!isOn);
    };

    return(
        <div className='container'>
            <div className='toggle-switch' style={{backgroundColor: isOn ? "green" : "#f44336"}} onClick={handleToggleSwitch}>
            <div className={`switch ${isOn ? 'on' : 'off'}`}>
                <span className='switch-state'>{isOn ? 'ON' : 'OFF'}</span>
            </div>

            </div>
        </div>
    );
}
