import React from "react";
import { melhores } from "../dados/filmes";
import CardFilme from "../components/filmes/CardFilme";

function Melhores() {
  return (
    <div>
      <h1>Melhores Filmes do Ano</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {melhores.map((f) => (
          <CardFilme key={f.id} filme={f} mostrarNota />
        ))}
      </div>
    </div>
  );
}

export default Melhores;
