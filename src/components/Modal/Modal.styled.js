import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;

  background-color: rgba(0, 0, 0, 0.8);

  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ModalWindow = styled.div`
  max-width: 80vw;
  max-height: 80vh;
`;

export const ModalImage = styled.img`
  display: block;
  max-width: 100%;
  max-height: 80vh;
`;
