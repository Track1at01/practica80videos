import './App.css'
import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreConcepts/CoreConcepts.jsx';
import { CORE_CONCEPTS } from "./data.js";
import TabButton from './components/TabButton/TabButton.jsx';
import { useState } from 'react';

function App() {
  const [selectedTopic, setSelectedtopic ] = useState("por favor, pulse una teta");
  function handleClick(selectedButton) {
    setSelectedtopic(selectedButton);
    console.log(`Ey! tetas ${selectedTopic}`)
  }

  return (

    <div className="app-shell">


      <Header />
      <section id="coreConcepts" className="core-concepts">
        <h2>Principales característetas</h2>
        <div className="concept-grid">
          <CoreConcepts
            {...CORE_CONCEPTS[0]}
          />
          <CoreConcepts
            {...CORE_CONCEPTS[1]}
          />
          <CoreConcepts
            {...CORE_CONCEPTS[2]}
          />
          <CoreConcepts
            {...CORE_CONCEPTS[3]}
          />
        </div>
      </section>


      <section id='reactExamples'>
        <h2>Ejemplos React</h2>
        <menu>
          <TabButton onClick={() => handleClick("Compotetas")} >aristoputas</TabButton>
          <TabButton onClick={() => handleClick("Compotetotas")} >Compotetas</TabButton>
          <TabButton onClick={() => handleClick("bufarracas")}> modelomamis</TabButton>
          <TabButton onClick={() => handleClick("mamalungas")} >mclovin</TabButton>

        </menu>

        {selectedTopic}

      </section>
      <main className="app-footer">
        <h2>No me pagan puntual</h2>
        <p>Pero al menos esta página ahora se ve mucho mejor.</p>
      </main>
    </div>
  );
}

export default App;
