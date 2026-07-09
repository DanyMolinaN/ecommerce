import React from 'react'
import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  0% {opacity: 0%},
  100% {opacity: 100%}
`

const Container = styled.div`
  width: min(600px, 100%);
  background-color: ${(props) => props.theme.body};
  animation: ${fadeIn} 1s;
  margin: 0 auto;
  padding: 20px 15px;
  box-sizing: border-box;
`

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 30vh;
`

const NoPastOrder: React.FC = () => {
  return(
    <Container>
      <Wrapper>
        You Have No Previous Orders!!!.
      </Wrapper>
    </Container>
  );
};

export default NoPastOrder;