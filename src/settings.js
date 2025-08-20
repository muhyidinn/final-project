import React, { useContext } from 'react'
import ReactSlider from 'react-slider'
import './Slider.css'
import SettingsContext from './SettingsContext';
import BackButtun from './BackButtun';

function Settings() {
  const settingsInfo = useContext(SettingsContext);

  return (
    <div style={{ textAlign: 'left' }}>

      <label>Work minutes: {settingsInfo.workMinutes}:00</label>
      <ReactSlider
        className={'slider'}
        thumbClassName={'thumb'}
        trackClassName={'track'}
        value={settingsInfo.workMinutes}
        onChange={newValue => settingsInfo.setWorkMinutes(newValue)}
        min={1}
        max={120}
        disabled   
      />

      
      <label>
        Break minutes: {settingsInfo.breakMinutes}:00 
        ({settingsInfo.breakMinutes === 5 ? "Short Break" : "Long Break"})
      </label>
      <ReactSlider
        className={'slider green'}
        thumbClassName={'thumb'}
        trackClassName={'track'}
        value={settingsInfo.breakMinutes}
        onChange={newValue => settingsInfo.setBreakMinutes(newValue)}
        min={5}
        max={15}
        step={10}  
      />

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <BackButtun onClick={() => settingsInfo.setShowSettings(false)} />
      </div>
    </div>
  )
}

export default Settings
