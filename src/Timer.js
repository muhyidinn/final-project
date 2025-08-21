
import React, { useContext, useState, useEffect, useRef } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import PlayButton from './PlayButton';
import PauseButton from './PauseButton';
import SettingsButtun from './settingsButton';
import SettingsContext from './SettingsContext';

const red = '#D1495B';
// const green = '#00798C';

function Timer() {
  const settingsInfo = useContext(SettingsContext);
  const [isPaused, setIsPaused] = useState(true);
  const [mode, setMode] = useState('work');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);

  const secondsLeftRef = useRef(secondsLeft);
  const isPausedRef = useRef(isPaused);
  const modeRef = useRef(mode);

  const tickSound = useRef(new Audio(process.env.PUBLIC_URL + '/zapsplat_vehicles_car_small_indicators_blinkers_hazards_click_tick_loop_102241.mp3'));
  const doneSound = useRef(new Audio(process.env.PUBLIC_URL + '/zapsplat_multimedia_notification_bell_chime_ring_alert_010_41164.mp3'));


  function switchMode() {
    if (modeRef.current === 'work') {
      setCompletedSessions(prev => {
        const updatedSessions = prev + 1;

        const nextMode = 'break';
        const nextSeconds = (updatedSessions % 4 === 0 ? 15 : 5) * 60;

        setMode(nextMode);
        modeRef.current = nextMode;
        setSecondsLeft(nextSeconds);
        secondsLeftRef.current = nextSeconds;

        return updatedSessions;
      });
    } else {

      const nextMode = 'work';
      const nextSeconds = settingsInfo.workMinutes * 60;

      setMode(nextMode);
      modeRef.current = nextMode;
      setSecondsLeft(nextSeconds);
      secondsLeftRef.current = nextSeconds;
    }
  }

  function tick() {
    secondsLeftRef.current--;
    setSecondsLeft(secondsLeftRef.current);
  }

  function initTimer() {
    setSecondsLeft(settingsInfo.workMinutes * 60);
    secondsLeftRef.current = settingsInfo.workMinutes * 60;
  }

  useEffect(() => {
    initTimer();

    const interval = setInterval(() => {
      if (isPausedRef.current) {
        tickSound.current.pause();
        tickSound.current.currentTime = 0;
        return;
      }

      if (tickSound.current.paused) {
        tickSound.current.loop = true;
        tickSound.current.play();
      }

      if (secondsLeftRef.current === 0) {
        tickSound.current.pause();
        tickSound.current.currentTime = 0;

        if (doneSound.current) {
          doneSound.current.currentTime = 0;
          doneSound.current.play().catch(err => {
            console.log("Error playing done sound:", err);
          });
        }

        switchMode();
      }

      tick();
    }, 1000);

    return () => clearInterval(interval);
  }, [settingsInfo]);

  const totalSeconds = mode === 'work'
    ? settingsInfo.workMinutes * 60
    : (completedSessions % 4 === 0 ? 15 : 5) * 60;

  const percentage = Math.round(secondsLeft / totalSeconds * 100);
  const minutes = Math.floor(secondsLeft / 60);
  let seconds = secondsLeft % 60;
  if (seconds < 10) seconds = '0' + seconds;

  const breakType = (mode === 'break') ? (completedSessions % 4 === 0 ? 'Long Break' : 'Short Break') : 'Work';

  return (
    <div>
      <CircularProgressbar
        value={percentage}
        text={minutes + ':' + seconds}
        styles={buildStyles({
          rotation: 0.25,
          strokeLinecap: 'butt',
          textSize: '16px',
          pathTransitionDuration: 0.5,
          pathColor: mode === 'work'? '#003D5B' : red,
          textColor: '#00798C',
          trailColor: '#EDAE49',
        })}
      />

      <div style={{ marginTop: '10px', fontSize: '16px', color: '#00798C' }}>
        {breakType}
      </div>

      <div style={{ marginTop: '20px' }}>
        {isPaused
          ? <PlayButton onClick={() => { 
              setIsPaused(false); 
              isPausedRef.current = false; 
              tickSound.current.loop = true; 
              tickSound.current.play(); 
            }} />
          : <PauseButton onClick={() => { 
              setIsPaused(true); 
              isPausedRef.current = true; 
              tickSound.current.pause(); 
              tickSound.current.currentTime = 0; 
            }} />}
      </div>

      <div style={{ marginTop: '20px' }}>
        <SettingsButtun onClick={() => settingsInfo.setShowSettings(true)} />
      </div>

      <div style={{ marginTop: '15px', fontSize: '18px', color: '#003D5B' }}>
        Completed Work Sessions: {completedSessions}
      </div>
    </div>
  );
}

export default Timer;

