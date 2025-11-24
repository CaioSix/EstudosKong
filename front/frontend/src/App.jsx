import { useEffect, useState } from 'react';
import './App.css';

// const API_URL = 'http://localhost:3000';
// const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const API_URL = import.meta.env.VITE_API_URL;

console.log('API_URL =>', API_URL);


function App() {
  const [names, setNames] = useState([]);
  const [newName, setNewName] = useState('');
  const [loadingList, setLoadingList] = useState(false);
  const [loadingAdd, setLoadingAdd] = useState(false);
  const [error, setError] = useState('');

  // carrega lista ao iniciar
  const fetchNames = async () => {
    try {
      setLoadingList(true);
      setError('');

      const res = await fetch(`${API_URL}/api/names`);
      const data = await res.json();
      setNames(data.names || []);
    } catch (err) {
      setError('Erro ao buscar nomes: ' + err.message);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchNames();
  }, []);

  // adiciona nome
  const handleAddName = async (e) => {
    e.preventDefault();

    if (!newName.trim()) return;

    try {
      setLoadingAdd(true);
      setError('');

      const res = await fetch(`${API_URL}/api/names`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newName }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erro ao adicionar nome');
        return;
      }

      setNames(data.names || []);
      setNewName('');
    } catch (err) {
      setError('Erro ao adicionar nome: ' + err.message);
    } finally {
      setLoadingAdd(false);
    }
  };

  // remove nome pelo índice
  const handleDelete = async (index) => {
    try {
      setError('');

      const res = await fetch(`${API_URL}/api/names/${index}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Erro ao remover nome');
        return;
      }

      setNames(data.names || []);
    } catch (err) {
      setError('Erro ao remover nome: ' + err.message);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Cadastro simples de nomes</h1>

        {/* Form de cadastro */}
        <form onSubmit={handleAddName} className="form">
          <label>
            Nome:
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Digite um nome"
            />
          </label>
          <button type="submit" disabled={loadingAdd}>
            {loadingAdd ? 'Salvando...' : 'Cadastrar'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {/* Lista */}
        <div className="list-header">
          <h2>Lista de nomes</h2>
          <button onClick={fetchNames} disabled={loadingList}>
            {loadingList ? 'Atualizando...' : 'Recarregar lista'}
          </button>
        </div>

        {loadingList && names.length === 0 && <p>Carregando...</p>}

        {names.length === 0 && !loadingList && (
          <p>Nenhum nome cadastrado ainda.</p>
        )}

        <ul className="list">
          {names.map((name, index) => (
            <li key={index}>
              <span>{name}</span>
              <button
                type="button"
                className="btn-delete"
                onClick={() => handleDelete(index)}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
