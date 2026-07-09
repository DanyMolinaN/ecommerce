import React, { useContext } from "react";
import styled from "styled-components";
import { Context as ProductContext } from "../../Context/ProductContext";
import { ProductContextState } from "../../Types/Product";
import { Context as UserContext } from "../../Context/UserContext";
import { UserContextState } from "../../Types/User";

import CartBalanceCard from "../CartBalanceCard/CartBalanceCard";
import CheckoutForm from "../CheckoutForm/CheckoutForm";
import EmptyCart from "../EmptyCart/EmptyCart";
import NewTabs from "../LoginRegister/Tabs/NewTabs";

const Container = styled.div`
  display: flex;
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  justify-content: center;
  padding-block: 50px;
  width: 100%;
  min-height: 100vh;
  overflow: auto;
  flex-wrap: wrap;
  gap: 24px;
  box-sizing: border-box;
`;
const FormWrapper = styled.div`
  margin-right: 50px;
  height: fit-content;
  width: min(520px, 100%);

  @media (max-width: 768px) {
    margin-right: 0;
  }
`;
const BalanceWrapper = styled.div`
  width: min(360px, 100%);
`;

const Cart: React.FC = () => {

  const { products, removeProductFromCart } = useContext(
    ProductContext
  ) as ProductContextState;
  const { currentUser } = useContext(UserContext) as UserContextState;

  for (let i: number = 0; i < products.length; i++) {
    if (products[i].amount < 1) {
      removeProductFromCart(products[i].itemId);
    }
  }

  const id = localStorage.getItem("curUserI");

  if (currentUser.userId === 0 && products.length > 0) {
    return (
      <Container>
        <BalanceWrapper style={{ textAlign: "center" }}>
          Please Sign in to View Cart
          <NewTabs />
        </BalanceWrapper>
      </Container>
    );
  }

  return (
      <Container>
        {products.length === 0 ? <EmptyCart /> : null}
        {products.length !== 0 && id ? (
          <>
            <FormWrapper>
              <CheckoutForm />
            </FormWrapper>
            <BalanceWrapper>
              <CartBalanceCard />
            </BalanceWrapper>
          </>
        ) : null
        }
      </Container>
    );
  };

export default Cart;