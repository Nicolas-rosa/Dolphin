import React from 'react';
import styled from 'styled-components';

const GCard = ({Text, Title}) => {
  return (
    <StyledCard>
      <div className="inner">
        <h2 className="card-title">{Title}</h2>
        <p className="card-description">
        {Text}
           </p>
      </div>
    </StyledCard>
  );
}

const StyledCard = styled.div`
 flex-grow: 1px;
  display: flex;
  cursor: pointer;
  position: relative;
  padding: 2px;
  border-radius: 100%;
  border: 0;
  text-shadow: 1px 1px #000a;
  background: linear-gradient(#00aa55, #00ff91);
  box-shadow: 0px 4px 6px 0px #0008;
  transition: 0.3s all;
  width: 5vw;
  height: 5vw;
  margin: 20px;

  &:hover {
    box-shadow: 0px 6px 12px 0px #0009;
  }

  &:active {
    box-shadow: 0px 0px 0px 0px #0000;
  }

  .inner {
    position: relative;
    inset: 0px;
    padding: 1em;
    border-radius: 100%;
    background: radial-gradient(circle at 50% 100%, #30f880 10%, #30f83a 55%),
      linear-gradient(#006a20, #07cd00);
    overflow: hidden;
    transition: inherit;
    width: 5vw;
    height: 5vw;
  }

  .inner::before {
    content: "";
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
`;

export default GCard;