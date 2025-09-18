import React from "react";
import { estreias } from "../dados/filmes";
import CardFilme from "../components/filmes/CardFilme";

function Estreias() {
  return (
    <div>
      <h1>Próximas Estreias</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {estreias.map((f) => (
          <CardFilme key={f.id} filme={f} mostrarData />
        ))}
      </div>
    </div>
  );
}

export default Estreias;
