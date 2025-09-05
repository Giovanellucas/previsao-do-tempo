import { useEffect, useState } from "react";
import api from "../services/api";

function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchUsers = async () => {
    const res = await api.get("/users", { params: { name, email } });
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Lista de Usuários</h1>
      <input placeholder="Filtrar por nome" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Filtrar por email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={fetchUsers}>Filtrar</button>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;