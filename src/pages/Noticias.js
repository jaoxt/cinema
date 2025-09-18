import React from "react";
import { noticias } from "../dados/filmes";
import CardFilme from "../components/filmes/CardFilme";

function Noticias() {
  return (
    <div>
      <h1>Notícias de Filmes</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        {noticias.map((n) => (
          <CardFilme key={n.id} filme={n} />
        ))}
      </div>
    </div>
  );
}

export default Noticias;
