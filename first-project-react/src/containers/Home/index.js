import Arrow from "../../assets/sect.svg";
import People from "../../assets/Consulting_Isometric 1.svg";
import useEnterKey from "../../hooks/useEnterKey";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Title  from "../../components/title";
import ContainerItens from "../../components/ContainerItens/index"
import Button from "../../components/Button"

import {
  Container,
  Image,
  InputLabel,
  Input,
} from "./styles";

function App() {
  const navigate = useNavigate();
  const InputName = useRef();
  const InputAge = useRef();
  const InputEmail = useRef();

  async function addNewUser() {
    if (
      !InputName.current.value ||
      !InputAge.current.value ||
      !InputEmail.current.value
    ) {
      alert("Preencha todos os campos!");
      return; // para a função aqui
    }


    await axios.post(`http://localhost:3001/users`, {
      name: InputName.current.value,
      age: InputAge.current.value,
      email: InputEmail.current.value,
    });

    navigate("/users", { replace: true });
  }

  useEnterKey(addNewUser);

  return (
    <>
      <Container>
        <Image alt="logo-imagem" src={People} />
        
        <ContainerItens>
          <Title>Olá!</Title>

          <InputLabel htmlFor="nome">Nome</InputLabel>
          <Input ref={InputName} placeholder="name" maxLength={10} />

          <InputLabel htmlFor="idade">Idade</InputLabel>
          <Input ref={InputAge} placeholder="idade" maxLength={3} />

          <InputLabel htmlFor="email">E-mail</InputLabel>
          <Input ref={InputEmail} placeholder="email" />

          <Button variant="dark" onClick={addNewUser} type="button">
            Cadastrar <img variant="reverse" alt="seta" src={Arrow} />
          </Button>
        </ContainerItens>
      </Container>
    </>
  );
}

export default App;
