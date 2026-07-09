import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styled, { keyframes } from 'styled-components';
import bcrypt from 'bcryptjs';
import { UserContextState } from '../../../Types/User';
import { Context } from '../../../Context/UserContext';

const fadeIn = keyframes`
  0% { opacity: 0; }
  100% { opacity: 1; }
`;

const Container = styled.div`
  background-color: ${(props: any) => props.theme.body};
  color: ${(props: any) => props.theme.text};
  padding: 40px;
  animation: ${fadeIn} 1s;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const InputWrapper = styled.div`
  width: 100%;
  text-align: center;
`;

const FinalWrapper = styled.div`
  width: 100%;
  margin: 5px;
  text-align: center;
`;

const Label = styled.label`
  font-weight: bold;
  margin: 10px;
  text-align: left;
`;

const Input = styled.input`
  font-size: 20px;
  width: 95%;
  padding: 5px;
  padding-inline: 8px;
  margin-bottom: 15px;
  color: ${(props: any) => props.theme.text};
  outline: 1px solid ${(props: any) => props.theme.border};
  border: none;
  background: transparent;
`;

const LoginButton = styled.button`
  border: none;
  background: #047d40;
  padding: 15px;
  font-size: 20px;
  color: white;
  cursor: pointer;

  &:hover {
    box-shadow: inset 0 0 10px 10px rgba(0, 0, 0, 0.3);
  }
`;

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  const { loginUser } = useContext(Context) as UserContextState;
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.name === 'email') {
      setEmail(e.target.value);
    } else {
      setPassword(e.target.value);
    }
  };

  const handleEncryptPassword = async (plainPassword: string) => {
    const saltRounds = 10;
    try {
      return await bcrypt.hash(plainPassword, saltRounds);
    } catch (error) {
      console.error('Error al encriptar contraseña:', error);
      return plainPassword;
    }
  };

  const handleLogin = async () => {
    const hashedPassword = await handleEncryptPassword(password);
    const login = {
      email,
      password: hashedPassword,
    };

    try {
      const headers = {
        'Access-Control-Allow-Origin': '*',
      };
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/users/login`, login, { headers });
      const user = res.data;

      if (user) {
        localStorage.setItem('curUserI', String(user.userId));
        loginUser(user);
        localStorage.setItem('curUserL', 'true');
        setError(false);
        navigate('/shop');
      } else {
        setError(true);
      }
    } catch (e) {
      setError(true);
    }
  };

  return (
    <Container>
      {error ? <h4>Please try again.</h4> : null}
      <Form>
        <Label>EMAIL ADDRESS</Label>
        <InputWrapper>
          <Input onChange={handleChange} name="email" type="email" />
        </InputWrapper>
        <Label>PASSWORD</Label>
        <FinalWrapper>
          <Input onChange={handleChange} name="password" type="password" />
        </FinalWrapper>
        <LoginButton type="button" onClick={handleLogin}>
          LOGIN
        </LoginButton>
      </Form>
    </Container>
  );
};

export default LoginForm;