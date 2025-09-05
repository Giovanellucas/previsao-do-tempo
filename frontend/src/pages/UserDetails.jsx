import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`).then(res => setUser(res.data));
  }, [id]);

  if (!user) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Detalhes do Usuário</h1>
      <p>Nome: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default UserDetails;