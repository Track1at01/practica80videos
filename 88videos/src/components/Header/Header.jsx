import reactImage from "../../assets/hero.png";
import "./Header.css"


const reactTitles = ["React Fundamentos", "React tetas99", "REACT TETAS COÑOOOOOOO"]


function getRandomIntInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}


export default function Header() {


  const tittleWinner = reactTitles[getRandomIntInRange(0, 2)]

  return (
    <header className="app-header">
      <img className="hero-logo" src={reactImage} alt="React logo" />
      <div>
        <h1>{tittleWinner}</h1>
        <p>Conceptos fundamentales de React para construir interfaces limpias.</p>
      </div>
    </header>
  );
}