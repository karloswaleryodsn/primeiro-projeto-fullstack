import styled from "styled-components";

import Fundo from "../../assets/bgimage.svg";
import LTlixo from "../../assets/18297 4.svg";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: url(${Fundo});
  background-size: cover;
  background-repeat: no-repeat; 
  background-position: center;
  width: 414px;
  height: 100vh;
  gap: 40px;
  overflow: hidden;
  margin: 0 auto;
`;

export const Image = styled.img`
  width: 328px;
  height: 176px;
  margin-top: 30px;
`;

export const ContainerItens = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 414px;
  min-height: 100vh;
  border-top-left-radius: 61px;
  border-top-right-radius: 61px;
  gap: 14px;
  background: linear-gradient(
    157.44deg,
    rgba(255, 255, 255, 0.6) 0.84%,
    rgba(255, 255, 255, 0.6) 0.85%,
    rgba(255, 255, 255, 0.15) 100%
  );
`;

export const InputLabel = styled.label`
  margin: 0 215px 1px 0px;
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
`;

export const Input = styled.input`
  color: #ffffff;
  opacity: 1;
  border-radius: 14px;
  width: 290px;
  height: 40px;
  background: #ffffff40;
  padding: 20px;
  cursor: pointer;
  outline: none;
  border: none;
  box-shadow: none;
  opacity: 0.7;
  transform: translateY(-4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;

  &:hover {
    opacity: 1;
    transform: translateY(0);
  }
`;


export const User = styled.li`
  border-radius: 14px;
  width: 290px;
  height: 40px;
  background: #ffffff40;
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 25px;
  opacity: 0.7;
  transform: translateY(-4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
  margin-top: 20px;

  &:hover {
    opacity: 1;
    transform: translateY(0);
  }

  p {
    font-weight: 400;
    font-size: 16px;
    color: #ffffff;
  }

  img {
    background: url(${LTlixo});
  }

  &:hover {
    opacity: 1;
    transform: translateY(0);
  }
`;
