import React from "react";

function App() {
  const cardapio = [
    {
      nome: "X-Burguer",
      descricao: "Pão, hambúrguer, queijo e molho especial",
      preco: 18.9,
    },
    {
      nome: "X-Salada",
      descricao: "Hambúrguer, queijo, alface e tomate",
      preco: 21.5,
    },
    {
      nome: "Batata Frita",
      descricao: "Porção média crocante",
      preco: 14.0,
    },
    {
      nome: "Refrigerante",
      descricao: "Lata 350ml",
      preco: 6.5,
    },
    {
      nome: "Milk Shake",
      descricao: "Chocolate, morango ou baunilha",
      preco: 16.9,
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.titulo}>🍔 O Cardápio da Lanchonete</h1>

      {cardapio.map((item, index) => (
        <div key={index} style={styles.card}>
          <h2>{item.nome}</h2>
          <p>{item.descricao}</p>
          <p style={styles.preco}>
            R$ {item.preco.toFixed(2)}
          </p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
    padding: "10px",
  },
  titulo: {
    textAlign: "center",
    color: "#d35400",
  },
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
};

export default App;