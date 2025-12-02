import React, { useState, useEffect } from 'react';

function App() {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || '1');
    const [currentOperand, setCurrentOperand] = useState('0');
    const [previousOperand, setPreviousOperand] = useState('');
    const [operation, setOperation] = useState(undefined);

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => {
            if (prev === '1') return '2';
            if (prev === '2') return '3';
            return '1';
        });
    };

    const clear = () => {
        setCurrentOperand('0');
        setPreviousOperand('');
        setOperation(undefined);
    };

    const deleteDigit = () => {
        if (currentOperand === '0') return;
        const newVal = currentOperand.toString().slice(0, -1);
        setCurrentOperand(newVal === '' ? '0' : newVal);
    };

    const appendNumber = (number) => {
        if (number === '.' && currentOperand.includes('.')) return;
        if (currentOperand === '0' && number !== '.') {
            setCurrentOperand(number.toString());
        } else {
            setCurrentOperand(currentOperand.toString() + number.toString());
        }
    };

    const chooseOperation = (op) => {
        if (currentOperand === '') return;
        if (previousOperand !== '') {
            compute(op);
        } else {
            setOperation(op);
            setPreviousOperand(currentOperand);
            setCurrentOperand('0');
        }
    };

    const compute = (nextOp) => {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case 'x':
                computation = prev * current;
                break;
            case '/':
                computation = prev / current;
                break;
            default:
                return;
        }

        // Check if we are chaining operations
        if (nextOp) {
            setPreviousOperand(computation.toString());
            setCurrentOperand('0');
            setOperation(nextOp);
        } else {
            setCurrentOperand(computation.toString());
            setOperation(undefined);
            setPreviousOperand('');
        }
    };

    // Helper to handle the equal button specifically
    const handleEqual = () => {
        compute();
    }

    const formatOperand = (operand) => {
        if (operand == null) return;
        const stringOperand = operand.toString();
        const [integer, decimal] = stringOperand.split('.');
        if (decimal == null) return parseFloat(integer).toLocaleString('en', { maximumFractionDigits: 0 });
        return `${parseFloat(integer).toLocaleString('en', { maximumFractionDigits: 0 })}.${decimal}`;
    };

    return (
        <main className="calculator-app">
            <header className="header">
                <h1>calc</h1>
                <div className="theme-toggle">
                    <span className="theme-label">THEME</span>
                    <div className="toggle-container">
                        <div className="toggle-numbers">
                            <span>1</span>
                            <span>2</span>
                            <span>3</span>
                        </div>
                        <div
                            className="toggle-switch"
                            onClick={toggleTheme}
                            role="button"
                            tabIndex="0"
                            aria-label="Switch theme"
                        >
                            <div className="toggle-thumb"></div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="screen">
                <div className="previous-operand">
                    {previousOperand ? `${formatOperand(previousOperand)} ${operation}` : ''}
                </div>
                <div className="current-operand">{formatOperand(currentOperand) || '0'}</div>
            </div>

            <div className="keypad">
                <button className="key" onClick={() => appendNumber('7')}>7</button>
                <button className="key" onClick={() => appendNumber('8')}>8</button>
                <button className="key" onClick={() => appendNumber('9')}>9</button>
                <button className="key del-key" onClick={deleteDigit}>DEL</button>
                <button className="key" onClick={() => appendNumber('4')}>4</button>
                <button className="key" onClick={() => appendNumber('5')}>5</button>
                <button className="key" onClick={() => appendNumber('6')}>6</button>
                <button className="key" onClick={() => chooseOperation('+')}>+</button>
                <button className="key" onClick={() => appendNumber('1')}>1</button>
                <button className="key" onClick={() => appendNumber('2')}>2</button>
                <button className="key" onClick={() => appendNumber('3')}>3</button>
                <button className="key" onClick={() => chooseOperation('-')}>-</button>
                <button className="key" onClick={() => appendNumber('.')}>.</button>
                <button className="key" onClick={() => appendNumber('0')}>0</button>
                <button className="key" onClick={() => chooseOperation('/')}>/</button>
                <button className="key" onClick={() => chooseOperation('x')}>x</button>
                <button className="key reset-key span-two" onClick={clear}>RESET</button>
                <button className="key equal-key span-two" onClick={handleEqual}>=</button>
            </div>
        </main>
    );
}

export default App;
