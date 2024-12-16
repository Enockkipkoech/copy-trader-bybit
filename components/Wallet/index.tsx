// components/Wallet/index.tsx
import { IoChevronBackOutline, IoEyeOutline, IoNotificationsOutline } from "react-icons/io5";
import { HiMinus, HiOutlineUser, HiPlus } from "react-icons/hi";
import { ActionButton, ActionButtons, ActionLabel, BalanceAmount, BalanceLabel, BalanceSection, HeaderContainer, HeaderRight, IconButton, IconCircle, PageContainer, WalletContainer } from './styles';
import { HiArrowsUpDown } from "react-icons/hi2";
import { useRouter } from 'next/router';

const Wallet = () => {
  const router = useRouter();
  return (
    <PageContainer>
      <WalletContainer>
        {/* <HeaderContainer>
          <IconButton onClick={() => router.back()}>
            <IoChevronBackOutline size={22} />
          </IconButton>
          <HeaderRight>
            <IconButton>
              <IoNotificationsOutline size={22} />
            </IconButton>
            <IconButton>
              <HiOutlineUser size={22} />
            </IconButton>
          </HeaderRight>
        </HeaderContainer> */}

        <BalanceSection>
          <BalanceLabel>
            Total balance <IoEyeOutline size={20} />
          </BalanceLabel>
          <BalanceAmount>$344.50</BalanceAmount>

          <ActionButtons>
            <ActionButton>
              <IconCircle>
                <HiPlus size={24} />
              </IconCircle>
              <ActionLabel>Deposit</ActionLabel>
            </ActionButton>

            <ActionButton>
              <IconCircle>
                <HiMinus size={24} />
              </IconCircle>
              <ActionLabel>Withdraw</ActionLabel>
            </ActionButton>

            <ActionButton>
              <IconCircle>
                <HiArrowsUpDown size={24} />
              </IconCircle>
              <ActionLabel>Swap</ActionLabel>
            </ActionButton>

            <ActionButton>
              <IconCircle>
                <HiArrowsUpDown size={24} />
              </IconCircle>
              <ActionLabel>More</ActionLabel>
            </ActionButton>
          </ActionButtons>
        </BalanceSection>
      </WalletContainer>
    </PageContainer>
  );
};

export default Wallet;