import React, { useContext, useRef } from 'react';
import styled from 'styled-components';
import { Search, ShoppingCartOutlined, StorefrontOutlined, AccountCircleOutlined } from '@mui/icons-material';
import { Badge } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Context as ProductContext } from '../../Context/ProductContext';
import { ProductContextState } from '../../Types/Product';

const Container = styled.div`
  height: 76px;
  background-color: ${(props: any) => props.theme.background};
  color: ${(props: any) => props.theme.text};
  position: sticky;
  z-index: 1000;
  width: 100%;
  top: 0;
  box-shadow: 0 4px 24px rgba(12, 17, 23, 0.12);
  border-bottom: 1px solid ${(props: any) => props.theme.border};
`;

const Wrapper = styled.div`
  height: 100%;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 768px) {
    padding: 10px 14px;
    justify-content: center;
  }
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  min-width: 0;

  @media (max-width: 768px) {
    flex: 1 1 100%;
  }
`;

const SearchContainer = styled.form`
  border: 1px solid ${(props: any) => props.theme.border};
  display: flex;
  align-items: center;
  margin-left: 16px;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(0,0,0,0.02);
  transition: box-shadow 150ms ease-in-out, transform 150ms ease;
  width: 100%;
  max-width: 420px;

  &:focus-within {
    box-shadow: 0 6px 18px rgba(11,105,255,0.12);
    transform: translateY(-1px);
  }

  @media (max-width: 480px) {
    margin-left: 0;
    padding: 6px 10px;
  }
`;

const Input = styled.input`
  border: none;
  background: transparent;
  color: ${(props: any) => props.theme.text};
  min-width: 90px;
  flex: 1;
  font-size: 0.95rem;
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
  padding: 4px;
  border-radius: 6px;
  &:hover { background: rgba(0,0,0,0.03); }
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
  letter-spacing: 4px;
  font-size: clamp(1.2rem, 4vw, 1.6rem);
  font-weight: 800;
  color: ${(props: any) => props.theme.text};
  margin: 0;
`;

const LogoMirror = styled.p`
  position: absolute;
  letter-spacing: 6px;
  transform: scale(1, -1) translateY(-67%);
  font-size: 2.2em;
  ${(props: any) => props.theme.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
`;

const MenuItem = styled.div`
  font-size: 14px;
  cursor: pointer;
  margin-left: 12px;
  padding: 10px;
  border-radius: 14px;
  transition: background 150ms ease, transform 150ms ease;
  display: flex;
  align-items: center;

  &:hover {
    background: rgba(11, 105, 255, 0.08);
    transform: translateY(-1px);
  }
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

