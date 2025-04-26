import peixe1 from '../Imgs/peixe1.svg';
import peixe2 from '../Imgs/peixe2.svg';
import peixe3 from '../Imgs/peixe3.svg';
import polvo from '../Imgs/polvo.svg';

import Container from "../Components/Container";
import Fish from "../Components/Fish";
import GCard from "../Components/Grass";
import Menu from "../Components/Menu";
import Card from "../Components/Water";
import styled from 'styled-components';

function Home() {
  return (
    <Wrapper>
     <FishWrapper>
     <Fish fishRef={polvo} />
     <Fish fishRef={peixe3} />
      <Fish fishRef={peixe2} />
      <Fish fishRef={peixe1} />
      </FishWrapper>
  
      <Container>
        <Card Title={"Olá"} />
        <Card />
        <Card Title={"titulo Grande"} Text={"texto Grande aqui pra vc otario saco porra bixo eu fico assim sabe bixo eu vou te quebrar na porrada"} />
        <Card />
        <Card />
        <Card />
        <GCard />
        <Card Title={"titulo medio"} Text={"texto medio aqui pra vc otario saco"} />
      </Container>

      <FishWrapper>
     <Fish fishRef={polvo} />
     <Fish fishRef={peixe3} />
      <Fish fishRef={peixe2} />
      <Fish fishRef={peixe1} />
      </FishWrapper>

      <footer>
        <Menu />
      </footer>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

const FishWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: start;
  gap: 10px; /* Espaçamento entre os peixes */

  @media (max-width: 768px) {
    gap: 5px; /* Reduz o espaçamento em telas menores */
  }
`;

export default Home;