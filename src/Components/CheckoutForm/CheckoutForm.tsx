import React, { useContext, useState } from "react";
import styled, { keyframes } from "styled-components";
import api from "../../api/client";
import { useNavigate } from "react-router-dom";
import { Context as ProductContext } from "../../Context/ProductContext";
import { Context as UserContext } from "../../Context/UserContext";
import { ProductContextState } from "../../Types/Product";
import { UserContextState } from "../../Types/User";

const fadeIn = keyframes`
    0% { opacity: 0%; }
    100% { opacity: 100%; }
`;

const Container = styled.div`
    width: min(520px, 100%);
    padding: 18px 22px;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.16);
    background-color: ${(props: any) => props.theme.body};
    animation: ${fadeIn} 0.9s ease;
    box-sizing: border-box;
    margin: 0 auto;
    border-radius: 28px;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-block: 6px;

    @media (max-width: 480px) {
      padding-inline: 10px;
    }
`;

const InputWrapper = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;
const CCWrapper = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
`;

const Label = styled.div`
    font-weight: 700;
    font-size: 0.9rem;
    color: ${(props: any) => props.theme.subtext || '#52606d'};
`;

const Input = styled.input`
    width: 100%;
    padding: 12px 14px;
    border-radius: 16px;
    color: ${(props: any) => props.theme.text};
    border: 1px solid ${(props: any) => props.theme.border};
    background: ${(props: any) => props.theme.background};
    outline: none;
    transition: border-color 150ms ease, box-shadow 150ms ease;

    &:focus {
      border-color: ${(props: any) => props.theme.altColor};
      box-shadow: 0 0 0 4px rgba(15, 109, 255, 0.1);
    }
`;

const PlaceOrder = styled.button`
    border: none;
    background: linear-gradient(135deg, #0f6dff 0%, #22d3ee 100%);
    padding: 16px;
    font-size: 1rem;
    font-weight: 700;
    color: white;
    border-radius: 18px;
    cursor: pointer;
    transition: transform 150ms ease, box-shadow 150ms ease;
    margin-top: 8px;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(15, 109, 255, 0.24);
    }
`;
const CheckoutForm: React.FC = () => {
    const { products, removeAllProductsFromCart } = useContext(
        ProductContext
    ) as ProductContextState;
    const { currentUser } = useContext(UserContext) as UserContextState;

    const [inputEmail, setInputEmail] = useState<string>(currentUser.email);
    const [inputAddress, setInputAddress] = useState<string>(currentUser.address);
    const [inputPhoneNumber, setInputPhoneNumber] = useState<string>(
        currentUser.phoneNumber
    );
    const [inputFirstName, setInputFirstName] = useState<string>(
        currentUser.firstName
    );
    const [inputLastName, setInputLastName] = useState<string>(
        currentUser.lastName
    );
    const handleEmailChange = (e: React.FormEvent<HTMLInputElement>) => {
    setInputEmail(e.currentTarget.value);
};

const handleAddressChange = (e: React.FormEvent<HTMLInputElement>) => {
    setInputAddress(e.currentTarget.value);
};

const handlePhoneNumberChange = (e: React.FormEvent<HTMLInputElement>) => {
    setInputPhoneNumber(e.currentTarget.value);
};

const handleFirstNameChange = (e: React.FormEvent<HTMLInputElement>) => {
    setInputFirstName(e.currentTarget.value);
};

const handleLastNameChange = (e: React.FormEvent<HTMLInputElement>) => {
    setInputLastName(e.currentTarget.value);
};

type CreateReceiptResponse = {
    userId : number,
    items: number[];
}
async function createReceipt() {
    let amountOfItems = 0;
    for (let i = 0; i < products.length; i++){
        amountOfItems += products[i].amount;
    }

    try {
        const { data } = await api.post<CreateReceiptResponse>('/receipts/create', {
            userId: currentUser.userId,
            items: products.map((product) => ({
                productId: product.itemId,
                quantity: product.amount,
            })),
            amountOfItems,
        });
        return data;
    } catch (error){
        return "An unexpected error occurred";
    }
}
const navigate = useNavigate();
const navigateToSuccess = async () => {
    const res = await createReceipt();
    if (res && typeof res === "object") {
        removeAllProductsFromCart();
        navigate("/success");
    } else {
        alert("Hubo un error al procesar tu compra. Por favor, intenta de nuevo.");
    }
};

return(
<Container>
    <Form>
        <InputWrapper>
            <Label>EMAIL ADDRESS</Label>
            <Input
                onChange={handleEmailChange}
                required
                type="email"
                value={inputEmail}
            ></Input>
        </InputWrapper>
        <InputWrapper>
            <Label>DELIVERY ADDRESS</Label>
            <Input onChange={handleAddressChange} value={inputAddress}></Input>
        </InputWrapper>
        <InputWrapper>
            <Label>PHONE NUMBER</Label>
            <Input
                onChange={handlePhoneNumberChange}
                type="tel"
                value={inputPhoneNumber}
                ></Input>
    </InputWrapper>
    <InputWrapper>
        <Label>FIRST NAME</Label>
        <Input
            onChange={handleFirstNameChange}
            value={inputFirstName}
        ></Input>
    </InputWrapper>
    <InputWrapper>
        <Label>LAST NAME</Label>
        <Input onChange={handleLastNameChange} value={inputLastName}></Input>
    </InputWrapper>
    <InputWrapper>
        <Label>CREDIT CARD NUMBER</Label>
        <Input maxLength={16} required placeholder="****************" />
    </InputWrapper>
    <CCWrapper>
        <InputWrapper>
            <Label>EXP DATE</Label>
            <Input type="text" required placeholder="mm/yyyy" />
        </InputWrapper>
        <InputWrapper>
            <Label>CVV</Label>
            <Input maxLength={3} required placeholder="***" />
        </InputWrapper>
    </CCWrapper>
    <PlaceOrder onClick={navigateToSuccess}>SUBMIT ORDER</PlaceOrder>
</Form>
</Container>
);
};

export default CheckoutForm;