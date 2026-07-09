import React, { useEffect, useContext, useState } from "react";
import { Context } from "../../Context/UserContext";
import api from "../../api/client";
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
  min-height: 100vh;
  display: flex;
  justify-content: center;
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  overflow: auto;
  padding: 30px 15px 50px;
  animation: ${textAppear} 1s;
`;

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-block: 50px;
  height: fit-content;
  justify-content: center;
`;

const ReceiptWrapper = styled.div`
  width: min(640px, 100%);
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
    if (!id || id <= 0) {
      setLoading(false);
      return;
    }
    const fetchUser = async () => {
      try {
        const res = await api.get<User>('/users/user', { params: { id } });
        const userData = res.data;
        if (userData) {
          updateCurrentUser(userData);
        }
        setLoading(false);
      } catch (error) {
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