import React, { useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import { Context } from "../../Context/UserContext";
import { User, UserContextState } from "../../Types/User";
import api from "../../api/client";

import styled, { keyframes } from "styled-components";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";

const textAppear = keyframes`
  0% { opacity: 0%; }
  100% { opacity: 100%; }
`;
const Container = styled.div`
  background-color: ${(props) => props.theme.body};
  color: ${(props) => props.theme.text};
  box-shadow: 0 0 10px 2px rgba(0,0,0,0.2);
  width: min(600px, 100%);
  margin: 10px auto;
  padding: 20px 15px;
  height: fit-content;
  animation: ${textAppear} 0.5s;
  box-sizing: border-box;
`;
const Title = styled.div`
  padding: 30px 25px 10px;
  font-weight: bold;
  font-size: 2em;

  @media (max-width: 480px) {
    padding: 20px 10px 8px;
    font-size: 1.6rem;
  }
`;
const Information = styled.div`
  display: flex;
  justify-content: center;
  padding: 5px 25px 10px;
`;
const Form = styled.form`
  display: flex;
  flex-direction: column;
  padding-inline: 25px;
  padding-bottom: 10px;
`;
const InputWrapper = styled.div`
  width: 100%;
  margin: 5px;
  text-align: center;
`;
const Label = styled.label`
  font-weight: bold;
  font-size: 18px;
  margin-block: 10px;
  text-align: left;
`;
const Input = styled.input`
  width: 95%;
  font-size: 18px;
  padding: 5px;
  padding-inline: 8px;
  margin-bottom: 15px;
  color: ${(props) => props.theme.text};
  outline: 1px solid ${(props) => props.theme.border};
  background: transparent;
  border: none;
`;

const ButtonWrapper = styled.div`
  width: 100%;
  text-align: center;
  background: #047d40;
`;
const SaveChanges = styled.button`
  border: none;
  width: 100%;
  background: #047d40;
  padding: 15px;
  font-size: 20px;
  color: white;
  cursor: pointer;
  &:hover {
    box-shadow: inset 0 0 10px 10px rgba(0, 0, 0, 0.3);
  }
`;

const AccountDetails: React.FC = () => {
  const { currentUser, updateCurrentUser, displayModal } = useContext(Context) as UserContextState;

  const [inputEmail, setInputEmail] = useState<string>(currentUser.email);
  const [inputAddress, setInputAddress] = useState<string>(currentUser.address);
  const [inputPhoneNumber, setInputPhoneNumber] = useState<string>(currentUser.phoneNumber);
  const [inputFirstName, setInputFirstName] = useState<string>(currentUser.firstName);
  const [inputLastName, setInputLastName] = useState<string>(currentUser.lastName);

  const handleLastNameChange = (e: React.FormEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value;
    setInputLastName(v);
    if (v.length > 0) {
      updateCurrentUser({ ...currentUser, lastName: v });
    }
  };

  const handleEmailChange = (e: React.FormEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value;
    setInputEmail(v);
    if (v.length > 0) {
      updateCurrentUser({ ...currentUser, email: v });
    }
  };

  const handleAddressChange = (e: React.FormEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value;
    setInputAddress(v);
    if (v.length > 0) {
      updateCurrentUser({ ...currentUser, address: v });
    }
  };

  const handlePhoneNumberChange = (e: React.FormEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value;
    setInputPhoneNumber(v);
    if (v.length > 0) {
      updateCurrentUser({ ...currentUser, phoneNumber: v });
    }
  };

  const handleFirstNameChange = (e: React.FormEvent<HTMLInputElement>) => {
    const v = e.currentTarget.value;
    setInputFirstName(v);
    if (v.length > 0) {
      updateCurrentUser({ ...currentUser, firstName: v });
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
  };

  const handleSave = useCallback(async () => {
    try {
      const { data } = await api.put<User>('/users/update', {
        userId: currentUser.userId,
        firstName: inputFirstName,
        lastName: inputLastName,
        email: inputEmail,
        address: inputAddress,
        phoneNumber: inputPhoneNumber,
      });
      setInputEmail(data.email);
      setInputAddress(data.address);
      setInputPhoneNumber(data.phoneNumber);
      setInputFirstName(data.firstName);
      setInputLastName(data.lastName);
      updateCurrentUser(data);
      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        // eslint-disable-next-line no-console
        console.error('Error message: ', error.message);
        return error.message;
      } else {
        // eslint-disable-next-line no-console
        console.error('Unexpected error: ', error);
        return 'An unexpected error occurred';
      }
    }
  }, [currentUser.userId, inputFirstName, inputLastName, inputEmail, inputAddress, inputPhoneNumber, updateCurrentUser]);

  const handleModal = () => {
    displayModal(true);
  };

  useEffect(() => {
    setInputEmail(currentUser.email);
    setInputAddress(currentUser.address);
    setInputPhoneNumber(currentUser.phoneNumber);
    setInputFirstName(currentUser.firstName);
    setInputLastName(currentUser.lastName);
  }, [currentUser]);

  return (
  <Container>
    <Title>
      <Person2OutlinedIcon style={{ fontSize: "2rem" }}> MY ACCOUNT DETAILS</Person2OutlinedIcon>
    </Title>
    <Information>Feel free to edit any fields to keep your profile up to date. Asterisks
(*) are used to denote a required field.
</Information>
<Form onClick={handleSubmit}>
  <Label>EMAIL ADDRESS*</Label>
  <InputWrapper>
    <Input onChange={handleEmailChange} type="email" value={inputEmail} />
  </InputWrapper>
  <Label>DELIVERY ADDRESS*</Label>
  <InputWrapper>
    <Input onChange={handleAddressChange} value={inputAddress} />
  </InputWrapper>
  <Label>PHONE NUMBER</Label>
  <InputWrapper>
    <Input onChange={handlePhoneNumberChange} type="tel" value={inputPhoneNumber} />
  </InputWrapper>
  <Label>FIRST NAME*</Label>
  <InputWrapper>
    <Input onChange={handleFirstNameChange} value={inputFirstName} />
  </InputWrapper>
  <Label>LAST NAME*</Label>
  <InputWrapper>
    <Input onChange={handleLastNameChange} value={inputLastName} />
  </InputWrapper>
  <ButtonWrapper onClick={handleModal}>
    <SaveChanges onClick={handleSave} type="button" >SAVE CHANGES</SaveChanges>
  </ButtonWrapper>
  </Form>
  </Container>
);
};

export default AccountDetails;
