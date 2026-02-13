import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [alarmTime, setAlarmTime] = useState("");
  const [isRinging, setIsRinging] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive]);

  // Alarm Check logic
  useEffect(() => {
    const now = new Date().toLocaleTimeString('en-GB', { hour12: false }).slice(0, 5);
    if (now === alarmTime) {
      setIsRinging(true);
    }
  }, [seconds, alarmTime]);

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
      <h2>Stopwatch: {seconds}s</h2>
      <button onClick={() => setIsActive(true)}>Start</button>
      <button onClick={() => setIsActive(false)}>Stop</button>
      <button onClick={() => {setSeconds(0); setIsActive(false)}}>Reset</button>

      <hr />

      <h3>Set Alarm</h3>
      <input type="time" onChange={(e) => setAlarmTime(e.target.value)} />
      {isRinging && <h2 style={{ color: 'red', blicker: 'infinite' }}>🔔 ALARM RINGING! 🔔</h2>}
      {isRinging && <button onClick={() => setIsRinging(false)}>Dismiss</button>}
    </div>
  );
};

export default Clock;