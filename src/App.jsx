import { useEffect, useState } from "react";
import PersonajeCard from "./components/PersonajeCard";

function App() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => {
        setPersonajes(data.results);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="container">
      <h1>Rick and Morty API</h1>

      <div className="grid">
        {personajes.map((personaje) => (
          <PersonajeCard
            key={personaje.id}
            personaje={personaje}
          />
        ))}
      </div>
    </div>
  );
}

export default App;