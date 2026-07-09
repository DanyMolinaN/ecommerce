import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';

const slideLeftAnimation = keyframes`
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0px);
    opacity: 1;
  }
`;

const slides = [
  {
    bg: 'f5fafd',
    title: 'Nueva colección',
    desc: 'Descubre los productos más recientes del momento.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
  {
    bg: 'eef2ff',
    title: 'Ofertas especiales',
    desc: 'Aprovecha descuentos únicos en productos seleccionados.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
  },
  {
    bg: 'fff7ed',
    title: 'Envío rápido',
    desc: 'Recibe tus pedidos con rapidez y seguridad.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
  },
];

const Container = styled.div`
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;
`;

const Arrow = styled.button<{ direction: string }>`
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 50%;
  left: ${(props) => props.direction === 'left' && '10px'};
  right: ${(props) => props.direction === 'right' && '10px'};
  margin: auto;
  cursor: pointer;
  opacity: 0.7;
  z-index: 2;
  border: none;
`;

const Wrapper = styled.div<{ $slideIndex: number }>`
  height: 100%;
  display: flex;
  transition: all 1.2s ease;
  transform: translateX(${(props) => props.$slideIndex * -100}vw);
`;

const Slide = styled.div<{ $bg: string }>`
  display: flex;
  width: 100vw;
  min-height: 80vh;
  background-color: #${(props) => props.$bg};
  align-items: center;
  justify-content: center;
  padding: 40px;
  box-sizing: border-box;
`;

const Image = styled.img`
  height: 80%;
  max-width: 45%;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 10px 0 40px 10px rgba(0, 0, 0, 0.25);
`;

const InfoContainer = styled.div`
  flex: 3;
  padding: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  animation: ${slideLeftAnimation} 1.8s;
`;

const Title = styled.h1`
  font-size: 70px;
`;

const Desc = styled.p`
  margin: 50px 0;
  font-size: 20px;
  font-weight: bold;
  letter-spacing: 3px;
`;

const Button = styled.button`
  padding: 10px;
  width: 200px;
  font-size: 20px;
  border: none;
  background-color: ${(props: any) => props.theme.body};
  color: ${(props: any) => props.theme.text};

  &:hover {
    box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.2);
    cursor: pointer;
  }
`;

const Slider: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);

  const handleClick = (direction: string) => {
    if (direction === 'left') {
      setSlideIndex(slideIndex > 0 ? slideIndex - 1 : 2);
    } else {
      setSlideIndex(slideIndex < 2 ? slideIndex + 1 : 0);
    }
  };

  const navigate = useNavigate();

  const navigateToShop = () => {
    navigate('/shop');
    window.scrollTo(0, 0);
  };

  return (
    <Container>
      <Arrow direction="left" onClick={() => handleClick('left')}>
        ←
      </Arrow>

      <Wrapper $slideIndex={slideIndex}>
        {slides.map((slide) => (
          <Slide key={slide.title} $bg={slide.bg}>
            <InfoContainer>
              <Title>{slide.title}</Title>
              <Desc>{slide.desc}</Desc>
              <Button onClick={navigateToShop}>Ver productos</Button>
            </InfoContainer>
            <Image src={slide.image} alt={slide.title} />
          </Slide>
        ))}
      </Wrapper>

      <Arrow direction="right" onClick={() => handleClick('right')}>
        →
      </Arrow>
    </Container>
  );
};

export default Slider;