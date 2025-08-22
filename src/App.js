import React, { useState, useEffect } from 'react';
import CalculatorButton from './components/CalculatorButton';
import Display from './components/Display';
import MemePlayer from './components/MemePlayer';
import './App.css';

console.log("Hello from button-animation!");

function App() {
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput('Ошибка');
    }
  };


  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (/[\d+\-*/.]/.test(key)) {
        handleClick(key);
      } else if (key === 'Enter' || key === '=') {
        handleEqual();
      } else if (key === 'Escape' || key === 'Delete' || key === 'Backspace') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [input]);

const buttons = [
  '1', '2', '3', '+',
  '4', '5', '6', '-',
  '7', '8', '9', '*',
  '.', '0', '/'
];
console.log(typeof null)

  return (
    <div className="App">
      <h1>Calculator</h1>
      <div className="display">{input || '0'}</div>
      <div className="buttons">
        {buttons.map((btnLabel) => (
          <CalculatorButton key={btnLabel} label={btnLabel} onClick={handleClick} />
        ))}
        <CalculatorButton label="=" onClick={handleEqual} />
        <CalculatorButton label="C" onClick={handleClear} />
      </div>
       <div className="meme-button-wrapper">
      <button className="meme-button"></button>
      <span className="tooltip">Не нажимать</span>
    </div>
    </div>
  );
}
export default App;
