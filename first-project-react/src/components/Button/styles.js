import styled from "styled-components";


export const Button = styled.button`
  color: #ffffff;
  margin-top: 30px;
  padding: 20px;
  border-radius: 6px;
  height: 55px;
  width: 290px;
  background: transparent;
  cursor: pointer;
  border: 0.5px solid #FFFFFf;
  transform: translateY(-4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  text-decoration: none;
  font-weight: 500;
  font-size: 17px;

  &:hover {
    opacity: 1;
  }

  &:active {
    opacity: 0.6;
  }

  img {
    width: 18px;
    transform: rotate(180deg);
 }

  img {
    width: 18px;
    transform: ${({ reverse }) =>
      reverse ? "rotate(180deg)" : "rotate(0deg)"};
  }

   background: ${({ variant }) =>
    variant === "dark" ? "#000" : "transparent"};

  border: ${({ variant }) =>
    variant === "dark" ? "none" : "0.5px solid #fff"};


`;
