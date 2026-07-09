import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { Context } from '../Context/UserContext';
import { User, UserContextState } from '../Types/User';
import Navbar from './Navbar/Navbar';
import Announcement from './Announcement/Announcement';
import { Routes, Route } from 'react-router-dom';
import Slider from './Slider/Slider';
import ProductLayout from './ProductLayout/ProductLayout';
import UserProfile from './UserProfile/UserProfile';
import Cart from './Cart/Cart';
import CheckoutCompleted from './CheckoutCompleted/CheckoutCompleted';
import Login from './LoginRegister/Login';
import styled, { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './Theme';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';

const Container = styled.div`
  background-color: ${(props: any) => props.theme.body};
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const ThemeButton = styled.button`
  position: fixed;
  z-index: 3;
  bottom: 60px;
  right: 20px;
  background: transparent;
  cursor: pointer;
  border: none;
`;

const Home: React.FC = () => {
  const [theme, setTheme] = useState('light');

  const themeToggler = () => {
    const nextTheme = localStorage.getItem('theme') === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  const id: number = Number(localStorage.getItem('curUserI'));
  const { updateCurrentUser, logged } = useContext(Context) as UserContextState;

  // fetch current user and theme when id changes
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get<User>('http://localhost:8000/users/user', {
          headers: { 'Access-Control-Allow-Origin': '*' },
          params: { id },
        });
        const tUser = res.data;
        if (tUser) {
          updateCurrentUser(tUser);
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('getTheUser error', e);
      }
    };
    void fetchUser();
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
  }, [id, updateCurrentUser]);

  return (
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      <ThemeButton onClick={themeToggler}>
        {theme === 'light' ? (
          <DarkModeOutlined style={{ fontSize: '3em', borderRadius: '50%', backgroundColor: 'transparent', color: '#333' }} />
        ) : (
          <LightModeOutlined style={{ fontSize: '3em', borderRadius: '50%', backgroundColor: 'transparent', color: 'white' }} />
        )}
      </ThemeButton>
      <Container>
        <Announcement />
        <Navbar />
        <Routes>
           <Route path='/' element={<Slider />} />
<Route path='/shop' element={<ProductLayout />} />
{ logged && localStorage.getItem("curUserL") === "true" ?
  <Route path='/profile' element={<UserProfile />} />
: null }
<Route path='/cart' element={<Cart />} />
<Route path='/login' element={<Login />} />
<Route path='/success' element={<CheckoutCompleted />} />
        </Routes>
        </Container>
    </ThemeProvider>
  );
};

export default Home;
