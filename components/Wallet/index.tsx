import { useEffect, useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { HiMinus, HiPlus } from "react-icons/hi";
import { RiMore2Fill } from "react-icons/ri";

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
  TabBar,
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
import CryptoAssets from "./CryptoAssets";
import { Iwallet } from "@/types/wallet";

const Wallet = () => {
  const router = useRouter();
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [Assets, setAssets] = useState([]);
  const [balance, setBalance] = useState(0);
  const [activeTab, setActiveTab] = useState("transactions");

  // const percentageChange = 11.3;
  // const isPositive = percentageChange >= 0;

  const handleDeposit = () => {
    setIsDepositModalOpen(true);
  };

  const { data: wallet, refetch: refetchWallet } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    let balance = 0;
    if (wallet) {
      setAssets(wallet.myCryptoWallet);
      wallet.myCryptoWallet.map((item: Iwallet) => {
        {
          balance += Number(item.amountInUsd);
        }
      });
      setBalance(balance);
    }
  }, [wallet]);

  //refetchWallet every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
    }, 30000);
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
              <RiMore2Fill size={24} />
            </IconCircle>
            <ActionLabel>More</ActionLabel>
          </ActionButton>
        </ActionButtons>

        <ReferRewards />

        <TabBar>
          {["Transactions", "Assets"].map((tab) => (
            <button
              key={tab.toLowerCase()}
              className={activeTab === tab.toLowerCase() ? "active" : ""}
              onClick={() => setActiveTab(tab.toLowerCase())}
            >
              {tab}
            </button>
          ))}
        </TabBar>

        {/* Tab Content */}
        {activeTab === "transactions" && <Transactions />}
        {activeTab === "assets" && <CryptoAssets assets={Assets} />}
        <DepositModal
          isOpen={isDepositModalOpen}
          onClose={() => setIsDepositModalOpen(false)}
        />
      </WalletContainer>
    </PageContainer>
  );
};

export default Wallet;
