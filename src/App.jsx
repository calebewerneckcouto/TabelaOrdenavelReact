import { useState } from "react";
import SearchBar from "./components/SearchBar";
import TableHeader from "./components/TableHeader";
import TableRow from "./components/TableRow";

function App() {
  const [data, setData] = useState([
    { id: 1, nome: "Ana Silva", idade: 28, cargo: "Desenvolvedora Frontend" },
    { id: 2, nome: "João Pereira", idade: 35, cargo: "Analista de Sistemas" },
    { id: 3, nome: "Mariana Costa", idade: 41, cargo: "Gerente de Projetos" },
    { id: 4, nome: "Carlos Santos", idade: 30, cargo: "Desenvolvedor Backend" },
    { id: 5, nome: "Fernanda Lima", idade: 27, cargo: "UX Designer" },
    { id: 6, nome: "Rafael Oliveira", idade: 33, cargo: "Engenheiro de Dados" },
    { id: 7, nome: "Patrícia Souza", idade: 29, cargo: "Product Owner" },
    { id: 8, nome: "Lucas Almeida", idade: 38, cargo: "Scrum Master" },
    { id: 9, nome: "Juliana Rocha", idade: 31, cargo: "QA Analyst" },
    { id: 10, nome: "Bruno Martins", idade: 36, cargo: "DevOps Engineer" },
    { id: 11, nome: "Camila Ribeiro", idade: 26, cargo: "Front-end Developer" },
    { id: 12, nome: "Diego Fernandes", idade: 40, cargo: "CTO" },
    { id: 13, nome: "Aline Moreira", idade: 32, cargo: "Data Scientist" },
    { id: 14, nome: "Thiago Carvalho", idade: 34, cargo: "Backend Developer" },
    { id: 15, nome: "Carla Mendes", idade: 29, cargo: "UI Designer" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState(null);

  // Ordenação
  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig) return 0;

    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === "ascending" ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === "ascending" ? 1 : -1;
    }
    return 0;
  });

  // Filtragem em tempo real
  const filteredData = sortedData.filter(
    (row) =>
      row.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onColumnClick = (key) => {
    let direction = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="container">
      <h1>Tabela de Usuários</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <table>
        <TableHeader onColumnClick={onColumnClick} />
        <tbody>
          {filteredData.map((row) => (
            <TableRow key={row.id} row={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
