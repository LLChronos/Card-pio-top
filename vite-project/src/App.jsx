import React, { useState } from "react";
import ItemCardapio from "./ItemCardapio";

function App() {
  const [totalItems, setTotalItems] = useState(0);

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
    {
      nome: "Pizza Margherita",
      descricao: "Massa fina, molho de tomate, queijo e manjericão",
      preco: 25.0,
    },
    {
      nome: "Salada Caesar",
      descricao: "Alface romana, croutons, parmesão e molho caesar",
      preco: 19.5,
    },
    {
      nome: "Sorvete",
      descricao: "Copo de sorvete de baunilha com calda",
      preco: 12.0,
    },
    {
      nome: "Café Expresso",
      descricao: "Café forte e aromático",
      preco: 5.0,
    },
    {
      nome: "Suco Natural",
      descricao: "Suco de laranja fresco",
      preco: 8.5,
    },
  ];

  const handleAddItem = () => {
    setTotalItems((prev) => prev + 1);
  };

  return (
    <div style={styles.container}>
      <p style={styles.totalText}>Total de itens no pedido: {totalItems}</p>
      <h1 style={styles.titulo}>🍔 O Cardápio da Lanchonete</h1>

      {cardapio.map((item, index) => (
        <ItemCardapio
          key={index}
          nome={item.nome}
          descricao={item.descricao}
          preco={item.preco}
          onAdd={handleAddItem}
        />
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
  totalText: {
    fontSize: "18px",
    marginBottom: "10px",
    fontWeight: "bold",
    color: "#333",
  },
};

export default App;