import React, { useContext } from 'react';
import styled, { keyframes } from 'styled-components';
import { Context } from '../../Context/ProductContext';
import { ProductContextState } from '../../Types/Product';
import CartCard from '../CartCard/CartCard';

const fadeIn = keyframes`
  0% { opacity: 0; }
  100% { opacity: 1; }
`;

const Container = styled.div`
  width: min(340px, 100%);
  display: flex;
  flex-direction: column;
  padding: 16px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
  margin: 0 auto 40px;
  background-color: ${(props: any) => props.theme.body};
  border-radius: 28px;
  animation: ${fadeIn} 1s ease;
`;

const CartBalance = styled.h3`
  margin: 0 0 12px;
  font-size: 1.3rem;
  font-weight: 800;
  border-bottom: 1px solid ${(props: any) => props.theme.border};
  padding-bottom: 12px;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  padding: 10px;
  height: 80%;
`;

const BottomWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid ${(props: any) => props.theme.border};
`;

const FinalWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 15px;
  padding-inline: 5px;
`;

const Title = styled.div`
  flex: 1;
  padding-bottom: 5px;
  font-size: 14px;
`;

const DollarAmount = styled.div`
  font-size: 16px;
`;

const Total = styled.div`
  flex: 1;
  font-weight: bold;
  font-size: 20px;
  padding-bottom: 5px;
`;

const CartBalanceCard: React.FC = () => {
  const { products, cartTotal } = useContext(Context) as ProductContextState;

  const subtotal = cartTotal(products);
  const taxes = subtotal * 1.19;
  const shipping = taxes > 950.3 ? 0 : 5;
  const total = (taxes + shipping).toFixed(2);

  return (
    <Container>
      <CartBalance>Cart Summary</CartBalance>
      {products.map((product, index) => (
        <CartCard
          key={index}
          itemId={product.itemId}
          imageUrl={product.imageUrl}
          name={product.name}
          description={product.description}
          price={product.price}
          amount={product.amount}
          itemOrder={index + 1}
        />
      ))}
      <Wrapper>
        <BottomWrapper>
          <Title>Subtotal</Title>
          <DollarAmount>${subtotal.toFixed(2)}</DollarAmount>
        </BottomWrapper>
        <BottomWrapper>
          <Title>Shipping</Title>
          <DollarAmount>${shipping.toFixed(2)}</DollarAmount>
        </BottomWrapper>
        <BottomWrapper>
          <Title>Tax</Title>
          <DollarAmount>${taxes.toFixed(2)}</DollarAmount>
        </BottomWrapper>
        <FinalWrapper>
          <Total>Total</Total>
          <DollarAmount>${total}</DollarAmount>
        </FinalWrapper>
      </Wrapper>
    </Container>
  );
};

export default CartBalanceCard;