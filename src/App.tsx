import { useEffect, useState } from "react";
import "./App.css";

function Contador() {
  useEffect(() => {
    // criamos um intervalo que será executado a cada 1 segundo
    const interval = setInterval(() => {
      console.log("Intervalo rodando...");
    }, 1000);

    return () => {
      console.log("Limpando o intervalo antes de desmontar o componente");
      clearInterval(interval);
    };
  }, []);

  return <h2>Sou o componente</h2>;
}

function App() {
  const [mostrar, setMostrar] = useState(true);

  return (
    <>
      <button onClick={() => setMostrar((prev) => !prev)}>
        {mostrar ? 'Remover contador' : 'Mostrar contador'}
      </button>

      {mostrar && <Contador />}
    </>
  );
}

export default App;
