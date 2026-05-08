function ItemCardapio({ nome, descricao, preco, onAdd }) {
  return (
    <div style={styles.card}>
      <h2>{nome}</h2>
      <p>{descricao}</p>
      <p style={styles.preco}>
        R$ {preco.toFixed(2)}
      </p>
      <button style={styles.button} onClick={onAdd}>
        Adicionar pedido
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  preco: {
    fontWeight: "bold",
    color: "#27ae60",
    fontSize: "18px",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#d35400",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ItemCardapio;