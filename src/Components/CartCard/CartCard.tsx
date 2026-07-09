import React, { useContext } from 'react';
import styled from 'styled-components';
import { Context } from '../../Context/ProductContext';
import { Product, ProductContextState } from '../../Types/Product';

const Container = styled.div`
  width: 100%;
  border-bottom: 1px solid ${(props: any) => props.theme.border};
  background-color: ${(props: any) => props.theme.body};
  transition: background 180ms ease;
  &:hover {
    background: rgba(15, 23, 42, 0.02);
  }
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  margin: 12px 0;
  width: 100%;
  padding: 20px;
`;

const DescriptionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 2;
`;

const ImageContainer = styled.div`
  height: 80px;
  flex: 1;
`;

const Image = styled.img`
  height: 100%;
  border-radius: 14px;
`;

const Title = styled.div`
  padding-top: 5px;
  font-size: 14px;
  margin-bottom: 10px;
`;

const CostWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

const Price = styled.p`
  font-size: 16px;
  font-weight: bold;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-right: 5px;
  margin-left: -10px;
`;

const Amount = styled.p`
  font-size: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const AdjustContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const Minus = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
`;

const Plus = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 18px;
`;

const DeleteButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: #ef4444;
  font-size: 22px;
  padding: 4px;
  transition: transform 150ms ease;
  &:hover {
    transform: scale(1.1);
  }
`;

const CartCard: React.FC<Product> = ({
  itemId: productId,
  imageUrl: img,
  name: title,
  price,
  amount,
}) => {
  const { itemsInCart, updateAmount, removeProductFromCart } = useContext(Context) as ProductContextState;

  const decrementItem = () => {
    itemsInCart(-1);
    updateAmount(productId, -1);
  };

  const incrementItem = () => {
    itemsInCart(1);
    updateAmount(productId, 1);
  };

  const deleteItem = () => {
    removeProductFromCart(productId);
  };

  return (
    <Container>
      <Wrapper>
        <ImageContainer>
          <Image src={img} alt={title} />
        </ImageContainer>
        <DescriptionWrapper>
          <Title>{title}</Title>
          <CostWrapper>
            <Price>${price.toFixed(2)}</Price>
            <Amount>x {amount}</Amount>
            <AdjustContainer>
              <Plus onClick={incrementItem}>▲</Plus>
              <Minus onClick={decrementItem}>▼</Minus>
            </AdjustContainer>
          </CostWrapper>
        </DescriptionWrapper>
        <DeleteButton onClick={deleteItem}>×</DeleteButton>
      </Wrapper>
    </Container>
  );
};

export default CartCard;