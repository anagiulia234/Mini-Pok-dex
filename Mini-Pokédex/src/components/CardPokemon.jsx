import styles from "./CardPokemon.module.css";

function CardPokemon ({foto, nome = "Pokemon indefinido", tipo = "Indefinido", poder = "Indefinido", id}) {
    return (
        <div className={styles.card}>
            <img
            src = {foto}
            alt = {`Foto de ${nome}`}
            className={styles.foto}
            />
           <p className={styles.texto}><strong> N°</strong>{id}</p>
            <h2 className={styles.nome}>{nome}</h2>
            <p className={styles.texto}><strong>Tipo:</strong>{tipo}</p>
            <p className={styles.texto}><strong>Poder:</strong>{poder}</p>
        </div>
    );
}

export default CardPokemon;