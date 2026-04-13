import { useState } from "react";
import CardFuncionario from "./CardFuncionario";
import styles from "./App.module.css";

function App() {
  // 1. Lista original (Base de dados)
  const listaFuncionarios = [
    { id: 1, nome: "Ana Silva", cargo: "Desenvolvedora Frontend", foto: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, nome: "Carlos Eduardo", cargo: "Engenheiro de Software", foto: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 3, nome: "Mariana Souza", cargo: "Designer UI/UX", foto: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 4, nome: "Rafael Lima", cargo: "Engenheiro DevOps", foto: "https://randomuser.me/api/portraits/men/22.jpg" },
  ];

  // 2. Estado para guardar o que o usuário digita
  const [busca, setBusca] = useState("");

  // 3. Lógica de Filtro (Processa a lista em tempo real)
  const funcionariosFiltrados = listaFuncionarios.filter((f) =>
  f.nome.toLowerCase().includes(busca.toLowerCase()) || 
  f.cargo.toLowerCase().includes(busca.toLowerCase())
);

  // 4. O Visual (JSX)
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Diretório de Colaboradores 👥</h1>
        
        <input 
          type="text" 
          placeholder="Pesquisar por nome..." 
          className={styles.barraBusca}
          value={busca}
          onChange={(e) => setBusca(e.target.value)} // Atualiza o estado ao digitar
        />
      </header>

      <main className={styles.grid}>
        {/* Renderização Condicional: Se houver resultados, mostra os cards, senão mostra erro */}
        {funcionariosFiltrados.length > 0 ? (
          funcionariosFiltrados.map((func) => (
            <CardFuncionario key={func.id} dados={func} />
          ))
        ) : (
          <div className={styles.vazio}>
            <p>Ops! Nenhum colaborador encontrado com este nome. 🤔</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;