import React from "react";

import { ContainerItens } from "./styles";

function ContainerItensComponent({ children, isBlur }) {
    return <ContainerItens isBlur={isBlur}>{children}</ContainerItens>;
}

export default ContainerItensComponent;