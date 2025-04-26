import styled, { keyframes } from 'styled-components';

const animateHeartRate = keyframes`
  from {
    stroke-dashoffset: 814;
  }
  to {
    stroke-dashoffset: calc(814 * -1);
  }
`;

const LoaderContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 550px;
  height: 206px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoaderSVG = styled.svg`
  position: absolute;
  width: 100%;
  height: auto;

  path {
    stroke-dasharray: 814;
    animation: ${animateHeartRate} 5s infinite linear forwards;
  }
`;

const Box = styled.div`
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 2; /* Coloca o conteúdo acima da animação */
`;

function Aurora({ children }) {
  return (
    <LoaderContainer>
      <LoaderSVG viewBox="0 0 100 100">
        <path d="M10,50 C20,10 40,10 50,50 C60,90 80,90 90,50" stroke="rgba(15, 180, 255, 0.6)" fill="transparent" strokeWidth="2" />
      </LoaderSVG>
      <Box>
        {children}
      </Box>
    </LoaderContainer>
  );
}

export default Aurora;