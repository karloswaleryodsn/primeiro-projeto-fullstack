import React from "react";
import Avatar from "../../assets/User Profile_Monochromatic 2.svg";
import trash from "../../assets/18297 4.svg";
import sect from "../../assets/sect.svg";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Title from "../../components/title";
import Button from "../../components/Button"

import { Container, Image, ContainerItens, User } from "./styles";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      const newGet = await axios.get("http://localhost:3001/users");
      setUsers(newGet.data);
    }

    getUsers();
  }, []);

   
  async function deleteUser(id) {

    await axios.delete(`http://localhost:3001/users/${id}`);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }

  
  function nav() {
    navigate("/", { replace: true });
  }

  return (
    <>
      <Container>
        <Image alt="logo-imagem" src={Avatar} />
        <ContainerItens isBlur={true}>
          <Title>Usuários</Title>

          <ul>
            {users.map((user) => (
              <User key={user.id}>
                <p>{user.name}</p>
                <p>{user.age}</p>
                <p>{user.email}</p>
                <button onClick={() => deleteUser(user.id)}>
                  <img src={trash} alt="imagem sect" />
                </button>
              </User>
            ))}
          </ul>
          <Button reverse isBack={true} onClick={nav}>
            <img src={sect} alt="imagem sect" />
            Voltar
          </Button>
        </ContainerItens>
      </Container>
    </>
  );
}

export default Users;
