import React, { useState } from 'react';
import Counter from './components/Counter';
import Clock from './components/Clock';

function App() {
  // 'menu', 'counter', or 'clock'
  const [activeComponent, setActiveComponent] = useState('menu');

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>My Multi-Tool App</h1>
      
      {/* Navigation Buttons */}
      <nav>
        <button onClick={() => setActiveComponent('counter')}>Show Counter</button>
        <button onClick={() => setActiveComponent('clock')}>Show Clock</button>
        <button onClick={() => setActiveComponent('menu')}>Home</button>
      </nav>

      <hr />

      {/* Conditional Rendering Area */}
      <main>
        {activeComponent === 'counter' && <Counter />}
        
        {activeComponent === 'clock' && <Clock />}
        
        {activeComponent === 'menu' && <p>Please select a tool above.</p>}
      </main>
    </div>
  );
}

export default App;