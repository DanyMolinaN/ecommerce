import React, { useContext, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { Context } from '../../Context/ProductContext'
import { Product, ProductContextState } from '../../Types/Product'

const slideInAnimation = keyframes`
  0% { transform: translateX(100%); }
  100% { transform: translateX(0px); }
`

const textAppearance = keyframes`
  0% { opacity: 0%; }
  100% { opacity: 100%; }
`

const Container = styled.div`
  width: min(280px, 100%);
  display: flex;
  flex-direction: column;
  margin: 18px 0;
  padding: 0;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.12);
  background-color: ${(props) => props.theme.body};
  color: ${(props) => props.theme.text};
  animation: ${slideInAnimation} 1s ease;
  transition: transform 200ms ease, box-shadow 200ms ease;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 24px 48px rgba(15, 23, 42, 0.18);
  }
  @media (max-width: 480px) {
    margin: 12px 0;
    height: auto;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  height: 250px;
  overflow: hidden;
`;
const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  animation: ${textAppearance} 0.9s;
`

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.04);
  color: #64748b;
  font-size: 14px;
  text-align: center;
`

const Title = styled.h3`
  font-weight: 900;
  padding: 18px 18px 8px;
  margin: 0;
  font-size: 1.1rem;
  animation: ${textAppearance} 0.9s;
`;

const DescriptionContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 18px 18px;
  text-align: left;
  gap: 12px;
`;

const Description = styled.p`
  animation: ${textAppearance} 0.9s;
  color: ${(props) => props.theme.subtext || '#52606d'};
  line-height: 1.5;
  min-height: 72px;
`;

const PriceContainer = styled.div`
  display: flex;
  justify-content: center;
`;
const Price = styled.p`
  margin: 0;
  font-weight: 800;
  font-size: 1.2rem;
  animation: ${textAppearance} 0.9s;
`;
const Cart = styled.button`
  margin: 0;
  border: none;
  padding: 12px 18px;
  border-radius: 999px;
  cursor: pointer;
  background: linear-gradient(135deg, #0f6dff 0%, #22d3ee 100%);
  color: white;
  font-weight: 700;
  transition: transform 150ms ease, box-shadow 150ms ease;
  animation: ${textAppearance} 0.9s;
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 24px rgba(15, 109, 255, 0.25);
  }
`;
const ProductCard: React.FC<Product> = ({ itemId: productId, imageUrl: img,
name: title, description: desc, price, amount}) => {
    const { addProductToCart, itemsInCart } = useContext(Context) as ProductContextState;
    const [hasImageError, setHasImageError] = useState(false);

    const addToCart = () => {
      addProductToCart({ itemId: productId, imageUrl: img, name: title, description: desc, price, amount});
      itemsInCart(1);
    }

    const handleImageError = () => {
      setHasImageError(true);
    }

    return (
      <Container>
        <ImageContainer>
          {hasImageError || !img ? (
            <Placeholder>No image available</Placeholder>
          ) : (
            <Image src={img} alt={title} onError={handleImageError} />
          )}
        </ImageContainer>
        <Title>{title}</Title>
    <DescriptionContainer>
      <Description>{desc}</Description>
      <PriceContainer>
        <Price>${price}</Price>
        <Cart onClick={addToCart}>Add to Cart</Cart>
      </PriceContainer>
    </DescriptionContainer>
  </Container>
)
}

export default ProductCard;