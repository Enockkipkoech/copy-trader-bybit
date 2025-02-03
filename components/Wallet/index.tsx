import { useEffect, useState } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { HiMinus, HiPlus } from "react-icons/hi";
import { TbRefresh } from "react-icons/tb";

import {
  ActionButton,
  ActionButtons,
  ActionLabel,
  BalanceAmount,
  BalanceLabel,
  BalanceSection,
  IconCircle,
  PageContainer,
  TabBar,
  WalletContainer,
} from "./styles";
import { HiArrowsUpDown } from "react-icons/hi2";
import Transactions from "../Transactions";
import DepositModal from "../Modals/DepositModal";
import { useRouter } from "next/router";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useQuery } from "@apollo/client";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import CryptoAssets from "./CryptoAssets";
import { Iwallet } from "@/types/wallet";
import { IoMdEyeOff } from "react-icons/io";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import ReferRewards from "../ReferRewards/ReferRewards";

const Wallet = () => {
  const router = useRouter();
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [assets, setAssets] = useState<Iwallet[]>([]);
  const [balance, setBalance] = useState(0);
  const [activeTab, setActiveTab] = useState("assets");
  const [balanceVisible, setBalanceVisible] = useState(true);

  const { data: fiatWallet, refetch: refetchFiatWallet } = useQuery(
    GET_FIAT_WALLET_QUERY
  );

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "KES",
        currency: "USD",
        value: fiatWallet?.fiatWallet.balance.toString(),
      },
    },
  });

  //refetch currency rates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetchCurrencyRates]);

  //refetch fiat wallet every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchFiatWallet();
    }, 30000);
    return () => clearInterval(interval);
  }, [refetchFiatWallet]);

  // Handle balance visibility toggle
  const handleBalanceVisibility = () => {
    setBalanceVisible((prev) => !prev);
  };

  // const percentageChange = 11.3;
  // const $isPositive = percentageChange >= 0;

  const handleDeposit = () => {
    setIsDepositModalOpen(true);
  };

  const {
    data: wallet,
    refetch: refetchWallet,
    loading: isLoadingAssets,
  } = useQuery(CRYPTO_WALLET);

  useEffect(() => {
    let balance = 0;
    if (wallet) {
      // sort by asset balances
      const sortedAssets = [...wallet.myCryptoWallet].sort(
        (a: Iwallet, b: Iwallet) =>
          parseFloat(b.amountInUsd) - parseFloat(a.amountInUsd)
      );
      setAssets(sortedAssets);

      wallet.myCryptoWallet.map((item: Iwallet) => {
        balance += Number(item.amountInUsd);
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
            Total balance
            <div
              role="button"
              onClick={handleBalanceVisibility}
              style={{ cursor: "pointer" }}
            >
              {balanceVisible ? (
                <IoEyeOutline size={20} />
              ) : (
                <IoMdEyeOff size={20} />
              )}
            </div>
          </BalanceLabel>
          <BalanceAmount>
            {balanceVisible ? (
              isLoadingCurrencyRates || isLoadingAssets ? (
                <span style={{ opacity: 0.5 }}>--.--</span> // Placeholder
              ) : (
                <>
                  $
                  <FormatWithSubscriptZeros
                    value={
                      (balance ?? 0) +
                      (currencyRates?.currencyRate?.data?.value ?? 0)
                    }
                  />
                </>
              )
            ) : (
              "**********"
            )}
          </BalanceAmount>
        </BalanceSection>

        <ActionButtons>
          <ActionButton onClick={handleDeposit}>
            <IconCircle>
              <HiPlus size={24} />
            </IconCircle>
            <ActionLabel>Deposit</ActionLabel>
          </ActionButton>
          <ActionButton onClick={() => router.push("/cryptowithdraw")}>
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
          <ActionButton onClick={() => router.push("/usd-usdt-swap")}>
            <IconCircle>
              <TbRefresh size={24} />
            </IconCircle>
            <ActionLabel>Buy/Sell</ActionLabel>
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

        {activeTab === "transactions" && <Transactions assets={assets}/>}
        {activeTab === "assets" && (
          <CryptoAssets
            assets={assets}
            currencyRates={currencyRates}
            isLoadingAssets={isLoadingAssets || isLoadingCurrencyRates}
          />
        )}
        <DepositModal
          isOpen={isDepositModalOpen}
          onClose={() => setIsDepositModalOpen(false)}
        />
      </WalletContainer>
    </PageContainer>
  );
};

export default Wallet;
