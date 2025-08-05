import React, { useState } from 'react';
import './App.css';
function App() {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [despesas, setDespesas] = useState([]);
  const total = despesas.reduce((acc, despesa) => acc + despesa.valor, 0);


  function adicionarDespesa(e) {
    e.preventDefault(); // impede o comportamento padrão do formulário de recarregar a página

    if (!descricao || !valor) {
      alert('Por favor, preencha a descrição e o valor.');
      return;
    }

    const novaDespesa = {
      id: Date.now(),
      descricao,
      valor: parseFloat(valor),
    };

    setDespesas([...despesas, novaDespesa]);
    setDescricao('');
    setValor('');
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Calculadora de Orçamento Pessoal</h1>

      <form onSubmit={adicionarDespesa}>
        <div>
          <label>Descrição:</label><br />
          <input
            type="text"
            value={descricao}
            onChange={e => setDescricao(e.target.value)}
            placeholder="Ex: Supermercado"
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>Valor:</label><br />
          <input
            type="number"
            value={valor}
            onChange={e => setValor(e.target.value)}
            placeholder="Ex: 100.00"
            step="0.01"
          />
        </div>

        <button type="submit" style={{ marginTop: '10px' }}>
          Adicionar Despesa
        </button>
      </form>

      <h2 style={{ marginTop: '30px' }}>Despesas Registradas:</h2>
      <ul>
        {despesas.map(despesa => (
          <li key={despesa.id}>
            {despesa.descricao}: R$ {despesa.valor.toFixed(2)}
          </li>
        ))}
      </ul>
<h3>Total gasto: R$ {total.toFixed(2)}</h3>

    </div>
  );
}


export default App;