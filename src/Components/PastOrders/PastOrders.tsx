import axios from "axios";
import React, { useContext, useEffect, useState } from "react";

import { Context } from "../../Context/UserContext";
import { UserContextState } from "../../Types/User";
import { Receipt } from "../../Types/Receipt";
import ReceiptCard from "../ReceiptCard/ReceiptCard";
import NoPastOrder from "../NoPastOrder/NoPastOrder";

import styled from "styled-components";

const Container = styled.div`
  width: 600px;
`;

const PastOrders : React.FC = () =>{
  const { currentUser } = useContext(Context) as UserContextState;

  const [receiptData, setReceiptData] = useState<Receipt[]>([]);

  

    useEffect(()=>{
      const fetchReceipts = async () => {
        try{
          const { data } = await axios.get<Receipt[]>(
            "http://localhost:8000/receipts/readuser",
            {
              headers: { "Acces-Control-Allow-Origin": "*" },
              params: { id: currentUser.userId},
            }
          );
          setReceiptData(data);
        } catch (error){
          if (axios.isAxiosError(error)){
            // eslint-disable-next-line no-console
            console.error("Error message: ", error.message);
          } else {
            // eslint-disable-next-line no-console
            console.error("Unexpected error: ", error);
          }
        }
      };
      void fetchReceipts();
    }, [currentUser.userId]);

    let user = localStorage.getItem("curUserI");

    return(
      <Container>
        { receiptData.length !== 0 ?
          (
            receiptData
              .filter((receipt) => currentUser.userId.toString() === user)
              .map((receipt) => (
                <ReceiptCard
                  key={receipt.receiptNumber}
                  receiptNumber={receipt.receiptNumber}
                  items={receipt.items}
                  userId={receipt.userId}
                  dateTime={receipt.dateTime}
                  total={Math.round(receipt.total * 100) / 100}
                />
              ))
)
:
(
<NoPastOrder />
)
}
</Container>
);
};

export default PastOrders;