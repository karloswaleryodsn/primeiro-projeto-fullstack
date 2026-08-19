import styled from "styled-components";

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
    )
    ${(props) =>
      props.isBlur &&
      `
    min-height: calc(
    100vh - 199px);
    
     background: linear-gradient(
    157.44deg,
    rgba(255, 255, 255, 0.25) 0%,
    rgba(255, 255, 255, 0.15) 50%,
    `};
`;
