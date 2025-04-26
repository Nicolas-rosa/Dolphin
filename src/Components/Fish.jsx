import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';

const Fish = ({ fishRef }) => {
  const fishElement = useRef(null);

  const moveFish = () => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const randomX = Math.random() * (windowWidth - 100);
    const randomY = Math.random() * (windowHeight - 100);

    fishElement.current.style.transform = `translate(${randomX}px, ${randomY}px)`;
  };

  useEffect(() => {
    moveFish();
    const intervalId = setInterval(moveFish, 1500);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <FishContainer
      ref={fishElement}
      onMouseEnter={moveFish}
    >
      <img src={fishRef} alt="Fish" width="100" height="100" />
    </FishContainer>
  );
};

const FishContainer = styled.div`
  position: absolute;
  transition: transform 2.5s ease;
  pointer-events: none; /* Evita que o mouse interaja com o peixe */
`;

export default Fish;