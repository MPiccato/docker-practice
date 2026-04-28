import { useState, useEffect, use } from "react";
import axios from "axios";

import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [caracter, setCaracter] = useState();

  useEffect(() => {
    axios
      .get("https://rickandmortyapi.com/api/character")
      .then((res) => {
        setCaracter(res.data.results);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <h1>Prueba Docker</h1>
      <h2>Personajes de Rick and Morty</h2>
      {caracter?.map((caracter) => (
        <div key={caracter.id}>
          <h3>{caracter.name}</h3>
          <p>Especie: {caracter.species}</p>
          <p>Estatus: {caracter.status}</p>
          <img src={caracter.image} alt={caracter.name} />
        </div>
      ))}
    </>
  );
}

export default App;
