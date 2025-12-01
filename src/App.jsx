import React, { useState } from 'react';
import './App.css';

function App() {
  const [showBox1, setShowBox] = useState(true);
  const showBox2 = <EtapBox />;
  const handleX =() =>{
    setShowBox(!showBox1)
  }

  return (
    <div className="App">
      <button  className ="CF" onClick={handleX}>{showBox1 ? "🙈" : "👀"}</button>
      <p>{showBox1 && showBox2}</p>

      
    </div>
  );
}



const EtapBox = () => {
  const [etap, setEtap] = useState(1);
  const [showBox1, setShowBox] = useState(true);
  const showBox2 = "<EtapBox />";

  const messages = [
    "Apprendre React ⚛️",
    "Réaliser un projet React 💼",
    "Passer l'exam React 🤑"
  ];

  const nextEtap = () => {
    if (etap < messages.length) {
      setEtap(etap + 1);
    } else {
      setEtap(1);
    }
  };

  const prevEtap = () => {
    if (etap > 1) {
      setEtap(etap - 1);
    } else {
      setEtap(messages.length);
    }
  };

  return (
    <div className="body">
      <div className="message">
        <h1>ZOOMxx</h1><br />
      </div>

      <div className="numbers">
        {messages.map((_, index) => (
          <div
            key={index}
            className={`number ${etap >= index + 1 ? 'active' : ''}`}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <br />

      <div className="message">
        Étape {etap}: {messages[etap - 1]}
      </div>

      <br />

      <div className="buttons">
        <button onClick={prevEtap}
          style={{backgroundColor: "#7950f2"}}
        >
          Précédent
        </button>
        <button 
          onClick={nextEtap}
          style={{backgroundColor: "#7950f2"}}
        >
          Suivant
        </button>
      </div>
    </div>
  );
};

export default App;

