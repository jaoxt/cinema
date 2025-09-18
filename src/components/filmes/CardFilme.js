import React from "react";
import styles from "./CardFilme.module.css";

function CardFilme({ filme, mostrarNota, mostrarData }) {
  return (
    <div className={styles.card}>
      <img src={filme.imagem} alt={filme.titulo} />
      <div className={styles.info}>
        <h3>{filme.titulo}</h3>
        {mostrarNota && <p className={styles.extra}>⭐ {filme.nota}</p>}
        {mostrarData && (
          <p className={styles.extra}>
            🎬 Estreia: {new Date(filme.data).toLocaleDateString()}
          </p>
        )}
        {filme.genero && <p className={styles.extra}>{filme.genero}</p>}
        {filme.resumo && <p className={styles.resumo}>{filme.resumo}</p>}
      </div>
    </div>
  );
}

export default CardFilme;
