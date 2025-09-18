import React from "react";
import { melhores } from "../dados/filmes";
import CardFilme from "../components/filmes/CardFilme";

function Home() {
  const destaques = melhores.slice(0, 2);
  return (
    <div>
      <h1>Bem-vindo ao CineWorld 🎥</h1>
      <p style={{ color: "#cbbddd" }}>
        Descubra notícias, estreias e os melhores filmes do ano!
      </p>
      <h2 style={{ marginTop: "2rem" }}>Destaques</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "3rem",
          marginTop: "1rem",
        }}
      >
        {destaques.map((f) => (
          <CardFilme key={f.id} filme={f} mostrarNota />
        ))}
      </div>
    </div>
  );
}

export default Home;
