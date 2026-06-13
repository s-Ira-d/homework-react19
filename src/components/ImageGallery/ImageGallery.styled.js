import styled from "styled-components";

export const Gallery = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;

  padding: 20px;
  list-style: none;
`;
