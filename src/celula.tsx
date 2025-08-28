import React from 'react';
import './celula.css';

const Celula: React.FC = () => {
  return (

    <div className="container">
    <div className="celula-box">
      <h1 className="celula-title">Comunidade</h1>

      <form>
        <label htmlFor="nome">Nome:</label>
        <input
          type="text"
          id="nome"
          name="nome"
          placeholder="Digite o nome da célula"
        />

        <label htmlFor="local">Local:</label>
        <input
          type="text"
          id="local"
          name="local"
          placeholder="Informe o local de encontro"
        />

        <label htmlFor="horario">Horário:</label>
        <input
          type="text"
          id="horario"
          name="horario"
          placeholder="Ex: Segundas às 20h"
        />

        <label htmlFor="lider">Líder:</label>
        <input
          type="text"
          id="lider"
          name="lider"
          placeholder="Nome do líder da célula"
        />

        <label htmlFor="usuario">Usuário:</label>
        <input
          type="text"
          id="usuario"
          name="usuario"
          placeholder="Nome de usuário"
        />

        <label htmlFor="senha">Senha:</label>
        <input
          type="password"
          id="senha"
          name="senha"
          placeholder="Digite a senha"
        />

        <button type="submit">Cadastrar</button>
      </form>
    </div>
    </div>
  );
};

export default Celula;
