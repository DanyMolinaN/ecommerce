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
  padding: 40px;
  animation: ${fadeIn} 1s;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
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

const RegisterForm: React.FC = () => {
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  const { loginUser } = useContext(Context) as UserContextState;
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.name === 'email') {
      setEmail(e.target.value);
    } else if (e.target.name === 'password') {
      setPassword(e.target.value);
    } else if (e.target.name === 'firstName') {
      setFirstName(e.target.value);
    } else if (e.target.name === 'lastName') {
      setLastName(e.target.value);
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

  const handleRegister = async () => {
    const hashedPassword = await handleEncryptPassword(password);
    const register = {
      firstName,
      lastName,
      email,
      password: hashedPassword,
    };

    try {
      const headers = {
        'Access-Control-Allow-Origin': '*',
      };
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/users/register`, register, { headers });
      const user = res.data;
      if (user) {
        localStorage.setItem('curUserI', String(user.userId));
        loginUser(user);
        localStorage.setItem('curUserL', 'true');
        setError(false);
        navigate('/profile');
      } else {
        setError(true);
      }
    } catch (error) {
      setError(true);
    }
  };

  return (
    <Container>
      {error ? <h4>Please try again.</h4> : null}
      <Form>
        <Label>FIRST NAME</Label>
        <InputWrapper>
          <Input onChange={handleChange} name="firstName" type="text" />
        </InputWrapper>
        <Label>LAST NAME</Label>
        <InputWrapper>
          <Input onChange={handleChange} name="lastName" type="text" />
        </InputWrapper>
        <Label>EMAIL ADDRESS</Label>
        <InputWrapper>
          <Input onChange={handleChange} name="email" type="email" />
        </InputWrapper>
        <Label>PASSWORD</Label>
        <FinalWrapper>
          <Input onChange={handleChange} name="password" type="password" />
        </FinalWrapper>
        <LoginButton type="button" onClick={handleRegister}>
          REGISTER
        </LoginButton>
      </Form>
    </Container>
  );
};

export default RegisterForm;