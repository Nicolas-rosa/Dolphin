import styled, { keyframes } from 'styled-components';

const animate_4010 = keyframes`
  0%, 100% {
    transform: translateY(-10px) rotate(0deg); /* Move para cima e sem rotação */
  }
  25% {
    transform: translateY(5px) rotate(2deg); /* Move para baixo e gira levemente */
  }
  50% {
    transform: translateY(-5px) rotate(-2deg); /* Move para cima e gira na direção oposta */
  }
  75% {
    transform: translateY(2px) rotate(1deg); /* Move para baixo e gira levemente */
  }
`;

const Lubble = styled.div`
  position: absolute;
  width: 5.5vw; /* Largura responsiva */
  height: 5.5vw; /* Altura responsiva */
  max-width: 200px; /* Largura máxima */
  max-height: 200px; /* Altura máxima */
  border-radius: 50%;
  border-width: 2px;
  border-style: solid;
  border-color: #f6f6fcb4;
  background: rgba(182, 227, 248, 0.342); /* Cor de fundo suave */
  box-shadow: 0 0 1px rgba(255, 255, 255, 0.5), inset 0 0 25px rgba(255, 255, 255, 0.25); /* Sombra externa e interna */
  animation: ${animate_4010} 3s ease-in-out infinite; /* Animação mais suave */
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* Transição suave para hover */

  &:hover {
    animation-play-state: paused;
    transform: scale(1.3); /* Aumenta levemente o tamanho */
    box-shadow: 0 0 2px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.3); /* Aumenta a sombra ao passar o mouse */
  }

  &::before {
    content: '';
    position: absolute;
    top: 15%; /* Ajustado para ser responsivo */
    left: 15%; /* Ajustado para ser responsivo */
    width: 4vw; /* Largura responsiva */
    height: 4vw; /* Altura responsiva */
    max-width: 30px; /* Largura máxima */
    max-height: 30px; /* Altura máxima */
    border-radius: 50%;
    background: rgba(147, 192, 255, 0.681); /* Cor de fundo suave */
    z-index: 10;
    filter: blur(1px); /* Aumenta o desfoque */
  }

  &::after {
    content: '';
    position: absolute;
    top: 40%; /* Ajustado para ser responsivo */
    left: 40%; /* Ajustado para ser responsivo */
    width: 3vw; /* Largura responsiva */
    height: 3vw; /* Altura responsiva */
    max-width: 20px; /* Largura máxima */
    max-height: 20px; /* Altura máxima */
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.056); /* Cor de fundo suave */
    z-index: 10;
    filter: blur(1px); /* Aumenta o desfoque */
  }

  span {
    position: absolute;
    border-radius: 50%;
  }

  span:nth-child(1) {
    inset: 10%;
    border-left: 2vw solid rgba(15, 180, 255, 0.5); /* Largura responsiva */
    filter: blur(4px);
  }

  span:nth-child(2) {
    inset: 10%;
    border-right: 2vw solid rgba(255, 68, 132, 0.5); /* Largura responsiva */
    filter: blur(4px);
  }

  span:nth-child(3) {
    inset: 10%;
    border-top: 2vw solid rgba(255, 235, 59, 0.5); /* Largura responsiva */
    filter: blur(4px);
  }

  span:nth-child(4) {
    inset: 20%;
    border-left: 2vw solid rgba(255, 68, 132, 0.5); /* Largura responsiva */
    filter: blur(6px);
  }

  span:nth-child(5) {
    inset: 10%;
    border-bottom: 1vw solid rgba(255, 255, 255, 0.5); /* Largura responsiva */
 filter: blur(4px);
    transform: rotate(330deg);
  }

  @media (max-width: 768px) { /* Para tablets */
    width: 10vw; /* Aumenta a largura para tablets */
    height: 10vw; /* Aumenta a altura para tablets */
    max-width: 150px; /* Ajusta a largura máxima */
    max-height: 150px; /* Ajusta a altura máxima */
    
    &::before {
      width: 6vw; /* Aumenta a largura do pseudo-elemento */
      height: 6vw; /* Aumenta a altura do pseudo-elemento */
    }

    &::after {
      width: 5vw; /* Aumenta a largura do pseudo-elemento */
      height: 5vw; /* Aumenta a altura do pseudo-elemento */
    }
  }

  @media (max-width: 480px) { /* Para dispositivos móveis */
    width: 15vw; /* Aumenta a largura para dispositivos móveis */
    height: 15vw; /* Aumenta a altura para dispositivos móveis */
    max-width: 100px; /* Ajusta a largura máxima */
    max-height: 100px; /* Ajusta a altura máxima */
    
    &::before {
      width: 8vw; /* Aumenta a largura do pseudo-elemento */
      height: 8vw; /* Aumenta a altura do pseudo-elemento */
    }

    &::after {
      width: 6vw; /* Aumenta a largura do pseudo-elemento */
      height: 6vw; /* Aumenta a altura do pseudo-elemento */
    }
  }
`;

const Box = styled.div`
  align-items: center;
  text-align: center; /* Centraliza o texto */
`;

function Bubble({ children }) {
  return (
    <Lubble>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <Box>
        {children}
      </Box>
    </Lubble>
  );
}

export default Bubble;