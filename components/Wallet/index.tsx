import { useEffect, useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { HiMinus, HiPlus } from "react-icons/hi";
import {
  ActionButton,
  ActionButtons,
  ActionLabel,
  BalanceAmount,
  // BalanceChange,
  BalanceLabel,
  BalanceSection,
  IconCircle,
  PageContainer,
  // PercentageWrapper,
  WalletContainer,
} from "./styles";
import {
  // HiArrowDownRight,
  HiArrowsUpDown,
  // HiArrowUpRight,
} from "react-icons/hi2";
import ReferRewards from "../ReferRewards/ReferRewards";
import Transactions from "../Transactions";
import DepositModal from "../Modals/DepositModal";
import { useRouter } from "next/router";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useQuery } from "@apollo/client";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";

const Wallet = () => {
  const router = useRouter();
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [tokens, setTokens] = useState([]);
  const [balance, setBalance] = useState(0);

  // const percentageChange = 11.3;
  // const isPositive = percentageChange >= 0;

  console.log("tokens", tokens);

  const handleDeposit = () => {
    setIsDepositModalOpen(true);
  };

  const { data: wallet, refetch: refetchWallet } = useQuery(CRYPTO_WALLET);

  console.log("wallet", wallet);

  useEffect(() => {
    let balance = 0;
    if (wallet) {
      setTokens(wallet.myCryptoWallet);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      wallet.myCryptoWallet.map((item: any) => {
        {
          balance += Number(item.amountInUsd);
        }
      });
      setBalance(balance);
    }
  }, [wallet]);

  //refetchWallet every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
    }, 60000);
    return () => clearInterval(interval);
  }, [refetchWallet]);

  return (
    <PageContainer>
      <WalletContainer>
        <BalanceSection>
          <BalanceLabel>
            Total balance <IoEyeOutline size={20} />
          </BalanceLabel>
          <BalanceAmount>
            $
            {FormatWithSubscriptZeros({
              value: balance,
            })}
          </BalanceAmount>
          {/* <BalanceChange>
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
          </BalanceChange> */}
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
