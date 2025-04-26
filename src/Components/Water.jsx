import React from 'react';
import styled from 'styled-components';

const Card = ({ Text, Title }) => {
  return (
    <StyledCard>
      <div className="inner">
        <h2 className="card-title">{Title}</h2>
        <p className="card-description">{Text}</p>
      </div>
    </StyledCard>
  );
}

const StyledCard = styled.div`
  flex-grow: 1;
  display: flex;
  cursor: pointer;
  position: relative;
  padding: 2px;
  border-radius: 6px;
  border: 0;
  text-shadow: 1px 1px #000a;
  background: linear-gradient(#006caa, #00c3ff);
  box-shadow: 0px 4px 6px 0px #0008;
  transition: 0.3s all;
  max-width: 300px;
  margin: 20px;

  &:hover {
    box-shadow: 0px 6px 12px 0px #0009;
  }

  &:active {
    box-shadow: 0px 0px 0px 0px #0000;
  }

  .inner {
    width: 100%; /* Ajusta a largura interna para 100% */
    position: relative;
    inset: 0px;
    padding: 1em;
    border-radius: 4px;
    background: radial-gradient(circle at 50% 100%, #30f8f8 10%, #30f8f800 55%),
      linear-gradient(#00526a, #009dcd);
    overflow: hidden;
    transition: inherit;
  }

  .inner::before {
    content: "";
    width: 110%;
    position: absolute;
    inset: 0;
    background: linear-gradient(-65deg, #0000 40%, #fff7 50%, #0000 70%);
    background-size: 200% 100%;
    background-repeat: no-repeat;
    animation: thing 2.5s ease infinite;
  }

  @keyframes thing {
    0% {
      background-position: 130%;
      opacity: 1;
    }

    to {
      background-position: -166%;
      opacity: 0;
    }
  }

  .card-title {
    color: white;
    font-weight: 550;
    margin: 0 0 10px;
  }

  .card-description {
    color: white;
    margin: 0;
  }

  /* Media Queries para responsividade */
  @media (max-width: 768px) { /* Tablets */
    max-width: 90%; /* Ajusta a largura máxima para 90% */
    margin: 10px; /* Reduz a margem */
  }

  @media (max-width: 480px) { /* Celulares */
    max-width: 100%; /* Ajusta a largura máxima para 100% */
    margin: 5px; /* Reduz ainda mais a margem */
    
    .inner {
      padding: 0.5em; /* Reduz o padding interno */
    }
  }
`;

export default Card;