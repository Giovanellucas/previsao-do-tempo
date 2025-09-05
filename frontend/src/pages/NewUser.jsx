import { useState } from "react";
import api from "../services/api";

function NewUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users", { name, email });
      alert("Usuário cadastrado com sucesso!");
      setName("");
      setEmail("");
    } catch (err) {
      alert("Erro ao cadastrar usuário");
    }
  };

  return (
    <div>
      <h1>Cadastrar Usuário</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default NewUser;