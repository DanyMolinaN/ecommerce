import React, { useContext, useRef } from 'react';
import styled from 'styled-components';
import { Search, ShoppingCartOutlined, StorefrontOutlined, AccountCircleOutlined } from '@mui/icons-material';
import { Badge } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Context as ProductContext } from '../../Context/ProductContext';
import { ProductContextState } from '../../Types/Product';

const Container = styled.div`
  height: 80px;
  background-color: ${(props: any) => props.theme.body};
  color: ${(props: any) => props.theme.text};
  position: sticky;
  z-index: 2;
  width: 100vw;
  top: 0;
  border-bottom: 2px solid ${(props: any) => props.theme.border};
`;

const Wrapper = styled.div`
  height: 100%;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`;

const SearchContainer = styled.form`
  border: 1px solid ${(props: any) => props.theme.border};
  display: flex;
  align-items: center;
  margin-left: 25px;
  padding: 5px 10px;
  border-radius: 5px;
`;

const Input = styled.input`
  border: none;
  background: transparent;
  color: ${(props: any) => props.theme.text};
  &:focus {
    outline: none;
    background: transparent;
  }
`;

const Button = styled.button`
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const Center = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  height: 100%;
  cursor: pointer;
`;

const Logo = styled.p`
  align-self: center;
  letter-spacing: 6px;
  font-size: 2.2em;
  color: ${(props: any) => props.theme.text};
`;

const LogoMirror = styled.p`
  position: absolute;
  letter-spacing: 6px;
  transform: scale(1, -1) translateY(-67%);
  font-size: 2.2em;
  ${(props: any) => props.theme.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const MenuItem = styled.div`
  font-size: 14px;
  cursor: pointer;
  margin-left: 24px;
`;

const Navbar: React.FC = () => {
  const productContext = useContext(ProductContext) as ProductContextState | null;
  const { products = [], itemSearch = () => undefined } = productContext ?? {};

  const navigate = useNavigate();
  const ref = useRef<HTMLInputElement>(null);
  let searchedProduct = '';

  const navigateToHome = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  const navigateToLogin = () => {
    if (localStorage.getItem('curUserL') === 'true') {
      navigate('/profile');
    } else {
      navigate('/login');
    }
    window.scrollTo(0, 0);
  };

  const navigateToCart = () => {
    navigate('/cart');
    window.scrollTo(0, 0);
  };

  const navigateToShop = () => {
    navigate('/shop');
    window.scrollTo(0, 0);
  };

  const updateCartAmount = (): number => {
    let itemsInCart = 0;
    for (let i = 0; i < products.length; i += 1) {
      itemsInCart += products[i].amount;
    }
    return itemsInCart;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    searchedProduct = e.currentTarget.value;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    itemSearch(searchedProduct);
    if (ref.current !== null) {
      ref.current.value = '';
    }
    navigateToShop();
  };

  return (
    <Container>
      <Wrapper>
        <Left>
          <SearchContainer onSubmit={handleSubmit}>
            <Input ref={ref} placeholder="Search" name="searchbar" onChange={handleChange} />
            <Button type="submit">
              <Search style={{ color: 'gray', fontSize: 16, cursor: 'pointer' }} />
            </Button>
          </SearchContainer>
        </Left>

        <Center onClick={navigateToHome}>
          <Logo>CompoColtis</Logo>
          <LogoMirror>CompoColtis</LogoMirror>
        </Center>

        <Right>
          <MenuItem onClick={navigateToShop}>
            <StorefrontOutlined style={{ opacity: 0.6, fontSize: '2em' }} />
          </MenuItem>
          <MenuItem onClick={navigateToLogin}>
            <AccountCircleOutlined style={{ opacity: 0.6, fontSize: '2em' }} />
          </MenuItem>
          <MenuItem onClick={navigateToCart}>
            <Badge badgeContent={updateCartAmount()} color="primary">
              <ShoppingCartOutlined style={{ opacity: 0.6, fontSize: '2em' }} />
            </Badge>
          </MenuItem>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Navbar;

