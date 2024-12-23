import { useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { HiMinus, HiPlus } from "react-icons/hi";
import {
  ActionButton,
  ActionButtons,
  ActionLabel,
  BalanceAmount,
  BalanceChange,
  BalanceLabel,
  BalanceSection,
  IconCircle,
  PageContainer,
  PercentageWrapper,
  WalletContainer,
} from "./styles";
import {
  HiArrowDownRight,
  HiArrowsUpDown,
  HiArrowUpRight,
} from "react-icons/hi2";
import ReferRewards from "../ReferRewards/ReferRewards";
import Transactions from "../Transactions";
import DepositModal from "../Modals/DepositModal";
import { useRouter } from "next/router";

const Wallet = () => {
  const router = useRouter();
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const percentageChange = 11.3;
  const isPositive = percentageChange >= 0;

  const handleDeposit = () => {
    setIsDepositModalOpen(true);
  };

  return (
    <PageContainer>
      <WalletContainer>
        <BalanceSection>
          <BalanceLabel>
            Total balance <IoEyeOutline size={20} />
          </BalanceLabel>
          <BalanceAmount>$344.50</BalanceAmount>
          <BalanceChange>
            <PercentageWrapper isPositive={isPositive}>
              {isPositive ? (
                <HiArrowUpRight size={14} strokeWidth={2.5} />
              ) : (
                <HiArrowDownRight size={14} strokeWidth={2.5} />
              )}
              {Math.abs(percentageChange)}%
            </PercentageWrapper>
            <span className="text">
              {isPositive ? "up" : "down"} this month
            </span>
          </BalanceChange>
        </BalanceSection>

        <ActionButtons>
          <ActionButton onClick={handleDeposit}>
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
          <ActionButton onClick={() => router.push("/swap")}>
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

        <ReferRewards />
        <Transactions />
        <DepositModal
          isOpen={isDepositModalOpen}
          onClose={() => setIsDepositModalOpen(false)}
        />
      </WalletContainer>
    </PageContainer>
  );
};

export default Wallet;
