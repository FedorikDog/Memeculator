import React, { useState, useEffect } from 'react';
import CalculatorButton from './components/CalculatorButton';
import './App.css';

const memeTriggers = {
  actual: {
    '1+1' : {
      type: 'actual',
      value: 'Смеющийся испанец'
    },
  },
  result: {
    '69': {
      type: 'result',
      value: 'Nice'
    },
  }
}
function App() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('calc')
  const [unlockedMemes, setUnlockedMemes] = useState([])

  const handleClick = (value) => {
    setInput((prev) => {
      if (value === '.') {
        if(prev === '') {
          return '0.';
        } else if (prev === '-') {
          return '-0.'
        }
        const lastNumber = prev.split(/[-+*/]/).pop();
        if(lastNumber.includes('.')) {
          return prev;
        }
      }
      return prev + value
    });
  };
  const checkTheMemes = (value, type) => {
    if (mode !== 'meme') return;
    const triggers = memeTriggers[type]
    if (triggers[value]) {
      return triggers[value]
    }
    return null;
  }
  const setActualMeme = (meme) => {
    if (!meme) return;
    const exists = unlockedMemes.some(item => item.value === meme.value)
    if (exists) return;
    setUnlockedMemes(prev => [...prev, meme]);
    alert(meme.value);
  }
  const handleClear = () => {
    setInput('');
  };
  const handleClearLast = () => {
    setInput(prev => prev.slice(0, -1))
  }

 const handleEqual = (currentInput = input) => {
  const inputMeme = checkTheMemes(input, 'actual')
  const tokens = [];
  let currentNumber = "";
  for (let index = 0; index < currentInput.length; index++) {
    const symbol = currentInput[index];
    if (symbol === " ") continue;

    if (
      symbol === "-" &&
      (index === 0 || "+-*/".includes(currentInput[index - 1]))
    ) {
      currentNumber = "-";
      continue;
    }
    if ( symbol === "." ) {
      currentNumber === "" ? currentNumber = "0." : currentNumber += symbol;
      continue;
    }
    if (/\d/.test(symbol)) {
      currentNumber += symbol;
      continue;
    }
    if ("+-*/".includes(symbol)) {
      if (currentNumber !== "") {
        tokens.push(Number(currentNumber));
        currentNumber = "";
      }
      tokens.push(symbol);
      continue;
    }
  }
  if (currentNumber !== "") {
    tokens.push(Number(currentNumber));
  }

  for (let i = 0; i < tokens.length; i++) {
    let result = 0;
    if ("*/".includes(tokens[i])) {
      result = tokens[i] === '*' ? tokens[i-1] * tokens[i+1] : tokens[i-1] / tokens[i+1];
      tokens.splice(i - 1, 3, result);
      i = i - 1;
    }
  }
  for (let i = 0; i < tokens.length; i++) {
    let result = 0;
    if ("-+".includes(tokens[i])) {
      result = tokens[i] === '+' ? tokens[i-1] + tokens[i+1] : tokens[i-1] - tokens[i+1];
      tokens.splice(i - 1, 3, result);
      i = i - 1;
    }
  }
    let result = String(tokens[0]) 
    setInput(result);
    const resultMeme = checkTheMemes(result, 'result');
    setActualMeme(inputMeme || resultMeme || null);
};

useEffect(() => {
  const handleKeyDown = (event) => {
    const key = event.key;
    
    if (key === 'Enter' || key === '=') {
      handleEqual(input);
      return;
    }
    if (key === 'Escape' || key === 'Delete') {
      handleClear();
      return;
    }
    if (key === 'Backspace') {
      handleClearLast();
      return;
    }
    if (mode === 'calc') {
      if ("0123456789.+-*/".includes(key)) {
        handleClick(key);
      }
    } else {
      handleClick(key);
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [input, mode]);

const buttons = [
  '1', '2', '3', '+',
  '4', '5', '6', '-',
  '7', '8', '9', '*',
  '.', '0', '/'
];

  return (
    <div className="App">
           <h1>{mode === 'calc' ? 'Calculator' : 'Memeculator'}</h1>
      <div className="display">{input || '0'}</div>
      <div className="buttons">
        {buttons.map((btnLabel) => (
          <CalculatorButton key={btnLabel} label={btnLabel} onClick={handleClick} />
        ))}
        <CalculatorButton label="=" onClick={() => handleEqual(input)} />
        <CalculatorButton label="C" onClick={handleClear} />
      </div>
       <div className="meme-button-wrapper">
      <button 
        style={{display : mode === 'calc' ? 'inline' : 'none'}} 
        className="meme-button" 
        onClick={() => setMode('meme')}></button>
      <span className="tooltip">Не нажимать</span>
    </div>
    </div>
  );
}
export default App;