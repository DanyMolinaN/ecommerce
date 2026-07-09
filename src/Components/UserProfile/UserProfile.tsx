import axios from "axios";
import React, { useEffect, useContext, useState } from "react";
import { Context } from "../../Context/UserContext";
import { UserContextState, User } from "../../Types/User";

import styled, { keyframes } from "styled-components";

import AccountDetails from "../AccountDetails/AccountDetails";
import PastOrders from "../PastOrders/PastOrders";
import ProfileNavigation from "../ProfileNavigation/ProfileNavigation";
import UpdateModal from "../UpdateModal/UpdateModal";

const textAppear = keyframes`
  0% { opacity: 0%; }
  100% { opacity: 100%; }
`;

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  overflow: scroll;
  animation: ${textAppear} 1s;
`;

const Wrapper = styled.div`
  display: flex;
  margin-block: 50px;
  height: fit-content;
`;

const ReceiptWrapper = styled.div`
  margin-top: 10px;
  background-color: ${(props) => props.theme.background};
  height: fit-content;
  box-shadow: 0 0 10px 2px rgba(0, 0, 0, 0.2);
`;

export const UserProfile : React.FC = () => {

  const {currentTab, updateCurrentUser, currentUser, modal} = useContext(Context) as UserContextState;

  const id: number = Number(localStorage.getItem("curUserI"));

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    updateCurrentUser(currentUser);
  }, [currentUser, updateCurrentUser]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get<User>("http://localhost:8000/users/user", {
          headers: { "Access-Control-Allow-Origin": "*" },
          params: { id: id },
        });
        const userData = res.data;
        if (userData) {
          updateCurrentUser(userData);
        }
        setLoading(false);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('UserProfile get user error', error);
        setLoading(false);
      }
    };
    void fetchUser();
  }, [id, updateCurrentUser]);

  if (loading) {
    return <Container />;
  }

  return(
    <>
      {modal ? <UpdateModal /> : null}
      <Container>
        <Wrapper>
          <ProfileNavigation />
          { currentTab === "1" ?
            (
              <AccountDetails />
            )
            :
            (
              <ReceiptWrapper>
                <PastOrders />
        </ReceiptWrapper>
      )
    }
    </Wrapper>
  </Container>
</>
  );
};

export default UserProfile;