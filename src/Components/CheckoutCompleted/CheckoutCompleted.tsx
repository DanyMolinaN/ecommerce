import React from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  justify-content: center;
  min-height: 100vh;
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  padding: 40px 20px;
`;

const Wrapper = styled.div`
  height: fit-content;
  width: min(400px, 100%);
  margin-top: 50px;
  padding: 30px;
  border-radius: 5px;
  background-color: ${(props) => props.theme.body};
  box-shadow: 0 0 10px 3px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 480px) {
    margin-top: 20px;
    padding: 20px;
  }
`;

const Content = styled.div`
  border-top: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  padding-bottom: 10px;
  text-align: center;
`;
const Link = styled.p`
  &:hover {
    cursor: pointer;
    color: #6bc5f2;
  }
`

const CheckoutCompleted: React.FC = () =>{
  const navigate = useNavigate();
  const navigateToProfile = () => {
    navigate('/profile');
    window.location.reload();
  }

return(
  <Container>
    <Wrapper>
      <Content>
        Thank You For Your Purchase! Your Order Should Arrive In 15 Business Days.
      </Content>
      <Content>
        To view your receipts, <Link onClick={navigateToProfile}>click here.</Link>
      </Content>
      </Wrapper>
      </Container>
)
};

export default CheckoutCompleted;