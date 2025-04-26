import Bubble from "./Bubble";
import styled from "styled-components";

function Menu() {
    return (
        <Nav>
            <a>
                <Bubble>
                    <Icon width="80%" height="80%" src="https://img.icons8.com/3d-fluency/94/home.png" alt="home" />
                    <Titulo>Home</Titulo>
                </Bubble>
            </a>
            <a>
                <Bubble>
                    <Icon width="80%" height="80%" src="https://img.icons8.com/?size=100&id=zUp64XaiqHhQ&format=png&color=000000" alt="movies" />
                    <Titulo>Movies</Titulo>
                </Bubble>
            </a>
            <a>
                <Bubble>
                    <Icon width="80%" height="80%" src="https://img.icons8.com/?size=100&id=tzDJZjq1VdIA&format=png&color=000000" alt="about" />
                    <Titulo>About</Titulo>
                </Bubble>
            </a>
        </Nav>
    );
}

export default Menu;

// Styled Component para a Navbar
const Nav = styled.nav`
    position: relative; /* Muda para fixed para que fique sempre visível */
    bottom: 20%; /* Posiciona na parte inferior da tela */
    left: 50%; /* Posiciona o lado esquerdo no meio da tela */
    transform: translateX(-60%); /* Centraliza horizontalmente */
    background-color: #333; /* Cor de fundo da navbar */
    color: white; /* Cor do texto */
    display: flex; /* Usando flexbox para layout */
    justify-content: center; /* Centraliza os itens dentro da navbar */
    align-items: center;
    width: auto; /* Ajusta a largura para o conteúdo */
    box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.5); /* Sombra opcional */
    z-index: 1000; /* Garante que a navbar fique acima de outros elementos */
    flex-direction: row;
    gap: 8vw; /* Espaçamento entre os itens */

    @media (max-width: 768px) { /* Para tablets */
        bottom: 13%; /* Ajusta a posição para tablets */
        gap: 15vw; /* Reduz o espaço entre os itens */
    }

    @media (max-width: 480px) { /* Para dispositivos móveis */
        bottom: 20%; /* Ajusta a posição para dispositivos móveis */
        gap: 20vw; /* Reduz ainda mais o espaço entre os itens */
    }

    @media (max-width: 1220px) { /* Para dispositivos móveis */
        bottom: 13%; /* Ajusta a posição para dispositivos móveis */
        gap: 20vw; /* Reduz ainda mais o espaço entre os itens */
    }
`;

const Icon = styled.img`
    position: relative;
`;

const Titulo = styled.h1`
    opacity: 100%;
    font-size: 1.5vw; /* Tamanho da fonte responsivo */
    text-align: center; /* Centraliza o texto */
    color: #0062ffc6; 
    box-shadow: 0 1px 1px 0 #ffff;
    backdrop-filter: blur(1px);
    -webkit-backdrop-filter: blur(4px);
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    z-index: 1000;
    margin-top: -3.5px;

    @media (max-width: 768px) { /* Para tablets */
        font-size: 2vw; /* Aumenta o tamanho da fonte para tablets */
    }

    @media (max-width: 480px) { /* Para dispositivos móveis */
        font-size: 3vw; /* Aumenta o tamanho da fonte para dispositivos móveis */
    }
`;