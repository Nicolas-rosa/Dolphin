import styled from 'styled-components';

function Container({ children }) {
  return (
    <Vidro>
      {children}
    </Vidro>
  );
}

export default Container;

const Vidro = styled.div`
  margin-left: auto;
  margin-right: auto;
  display: flex;
  flex-grow: 1;
  gap: 20px; /* Espaçamento entre os cards */
  padding: 20px; /* Adiciona um pouco de espaço interno */
  backdrop-filter: blur(5px) saturate(68%);
  -webkit-backdrop-filter: blur(5px) saturate(68%);
  background-color: rgba(255, 255, 255, 0);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.125);
  width: auto;
  height: 20%;
  max-width: 100%; /* Prevent overflow */
  flex-wrap: wrap;
  bottom: 20%;
  
  /* Media Queries para responsividade */
  
  @media (max-width: 768px) { /* Tablets */
    width: 80%;
    max-height: 20% ; /* Ajusta a altura para auto em telas menores */
    padding: 15px; /* Reduz o padding */
  }

  @media (max-width: 480px) { /* Celulares */
    width: 90%;
    padding: 10px; /* Reduz ainda mais o padding */
    gap: 10px; /* Reduz o espaçamento entre os cards */
  }
`;