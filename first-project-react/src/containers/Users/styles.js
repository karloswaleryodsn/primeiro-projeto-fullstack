import styled from "styled-components";
import FundoUsers from "../../assets/bg.image.png";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: url(${FundoUsers});
  background-size: cover;
  width: 428px;
  min-height: 100vh; 
  gap: 40px;
  margin: 0 auto;
  overflow: hidden;
`;

export const Image = styled.img`
  width: 307px;
  height: 99px;
  margin-top: 60px;
`;

export const ContainerItens = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 460px;
  min-height: calc(
    100vh - 199px
  );
  padding-bottom: 40px;
  border-top-left-radius: 61px;
  border-top-right-radius: 61px;
  gap: 14px;
  background: linear-gradient(
    157.44deg,
    rgba(255, 255, 255, 0.25) 0%,
    rgba(255, 255, 255, 0.15) 50%,
  );
`;

export const Button = styled.button`
  color: #ffffff;
  margin-top: 35px;
  border-radius: 14px;
  height: 55px;
  width: 290px;
  background: no-repeat right 50px center;
  background-size: 20px 20px;
  cursor: pointer;
  border: 1px solid #ffffff;
  opacity: 0.8;
  text-align: center;
  padding-top: 4px;
  text-decoration: none;
  font-weight: 500;
  font-size: 17px;
  margin-bottom: 30px;

  &:hover {
    opacity: 1;
    transform: translateY(0);
  }

  &:active {
    opacity: 0.6;
  }

  img {
    transform: rotateY(180deg);
    height: 14px;
    padding-left: 18px;
    padding-top: 4px;
  }
`;

export const User = styled.li`
  border-radius: 14px;
  width: 400px;
  height: 40px;
  background: #51505040;
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 25px;
  opacity: 0.9;
  transform: translateY(-4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
  padding: 0 25px;

  &:hover {
    opacity: 1;
    transform: translateY(0);
  }

  p {
    font-weight: 400;
    font-size: 16px;
    color: #ffffff;
    flex: 1;
    white-space: nowrap;
    overflow-x: scroll;
    overflow-y: hidden;
    text-overflow: clip;

    -ms-overflow-style: none;
    scrollbar-width: none;
    ::-webkit-scrollbar {
      display: none;
    }
  }

  button {
    width: 24px;
    height: 28px;
    cursor: pointer;
    background: none;
    border: none;

    &:hover {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
