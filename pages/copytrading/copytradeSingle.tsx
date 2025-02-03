import { InputBox, YellowButton } from "@/components/common/common-styles";
import { CustomDropdown } from "@/components/common/MyTradesContainer/selectOption";
import {
  CheckBoxContainer,
  CopyTradingContainer,
  CopyTradingFlexColumn,
  ProfileCard,
  ProSubTitle,
  TopCard,
  TradersContiner,
} from "@/components/copytrading/styles";
import Layout from "@/components/Layout";
import AlertModal from "@/components/Modals/AlertModal";
import {
  Currency,
  Input,
  InputGroup,
} from "@/components/withdrawCrypto/Amount/styles";
import { CRYPTO_WALLET } from "@/queries/explore";
import { COPY_THE_TRADER_MUTATION } from "@/queries/payment";
import { Iwallet } from "@/types/wallet";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { useMutation, useQuery } from "@apollo/client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { GoStarFill } from "react-icons/go";
import styled from "styled-components";

interface DialogOverlayProps {
  open: boolean;
}
interface OptionType {
  value: string;
  label: string;
}
const cryptoData = [
  { value: "USDT", label: "USDT", imageSrc: "/usdt.svg" },
  { value: "BTC", label: "BTC", imageSrc: "/btc.png" },
  { value: "ETH", label: "ETH", imageSrc: "/eth.png" },
  { value: "BNB", label: "BNB", imageSrc: "/bnb.svg" },
  { value: "USDC", label: "USDC", imageSrc: "/usdc.webp" },
];

const options: OptionType[] = [
  { value: "1", label: "Trade 1 for 1" },
  { value: "3", label: "3x" },
  { value: "5", label: "5x" },
];

const CopyTradeSingle = () => {
  const [amount, setAmount] = useState("");
  const [copyTradingChecked, setCopyTradingChecked] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [openTermsModal, setOpenTermsModal] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [selectLeverage, setSelectLeverage] = useState<string>("1");
  const [showBlur, setShowBlur] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openSummaryModal, setOpenSummaryModal] = useState(false);
  const [selectLock, setSelectLock] = useState("2");
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [redirectToReceiptTrade, setRedirectToReceiptTrade] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(cryptoData[0]);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleAssetChange = (value: string) => {
    const selectedCode = value;
    const asset = cryptoData.find((crypto) => crypto.value === selectedCode);
    setSelectedAsset(asset!);
  };

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  // console.log("traderDAta: ", traderData);

  const [copyTheTrader, { error: copyTheTraderError }] = useMutation(
    COPY_THE_TRADER_MUTATION
  );

  const volume = parseFloat(
    (parseFloat(amount) * parseFloat(selectLeverage)).toString()
  );

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
    // Validate the input amount
    const numericValue = parseFloat(event.target.value);
    if (isNaN(numericValue)) {
      setErrorMessage("");
    } else if (numericValue > selectedAssetData?.balance) {
      setErrorMessage("Insufficient funds.");
    } else {
      setErrorMessage(""); // Clear error message when valid input is entered
    }
  };
  const handleLeverageChange = (value: string) => {
    setSelectLeverage(value);
  };
  const isFormValid = () => {
    const amountValue = parseFloat(amount);
    return (
      selectLeverage &&
      amountValue <= selectedAssetData?.balance &&
      termsChecked &&
      selectLock &&
      copyTradingChecked &&
      selectedAsset
    );
  };

  const redirectToCopyTradeReceiptPage = () => {
    const queryString = `?trader=${encodeURIComponent(
      JSON.stringify(traderData)
    )}&amount=${encodeURIComponent(amount)}&selectLeverage=${encodeURIComponent(
      selectLeverage
    )}&selectLock=${encodeURIComponent(selectLock)}
    &selectedAsset=${encodeURIComponent(JSON.stringify(selectedAsset))}`;
    router.push(`/copytrading/copytrade-receipt${queryString}`);
  };
  const handleOpenModal = () => {
    setOpenSummaryModal(true);
    setShowBlur(true);
  };
  const handlecloseModal = () => {
    setOpenSummaryModal(false);
    setShowBlur(false);
  };
  const handleConfirmCopyTrade = async () => {
    setIsClicked(isClicked);
    if (!isFormValid()) {
      toast.error("Please fill all fields correctly.");
      setIsClicked(false);
      return;
    }
    setShowBlur(true);
    setOpenSummaryModal(true);
    setOpenSuccessModal(true);

    try {
      const response = await copyTheTrader({
        variables: {
          data: {
            traderId: traderData.id,
            leverage: selectLeverage,
            token: `0x55d398326f99059fF775485246999027B3197955`, // BUSDT
            period: selectLock,
            amount: amount,
            copyType: "crypto",
          },
        },
      });
      // Show success toast
      toast.success(
        response.data.copyTheTrader?.message || "Successfully copied the trader"
      );
      setIsTraderCopied(isTraderCopied);
      setOpenSummaryModal(true);
      setOpenSuccessModal(true);
      setRedirectToReceiptTrade(redirectToReceiptTrade);
      redirectToCopyTradeReceiptPage();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      toast.error(
        copyTheTraderError?.message ||
          "Insufficient balance in your account. Please top update and try again later"
      );
      setOpenSuccessModal(false);
      router.push("/wallet");
    } finally {
      setIsClicked(false);
      handlecloseModal();
      setSelectLock("2");
    }
  };

  //get all wallet assets info
  const { data: balanceData, refetch: refetchBalance } =
    useQuery(CRYPTO_WALLET);

  //refetch wallet balance every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetchBalance();
    }, 10000); //refetch every 10 sec
    return () => clearInterval(interval);
  }, [refetchBalance]);

  //get balance of selected asset
  const selectedAssetData = balanceData?.myCryptoWallet?.find(
    (asset: Iwallet) => asset.symbol === selectedAsset.value
  );

  //onclick max button set max value of selected asset
  const handleMax = () => {
    const maxAmount = selectedAssetData?.balance;
    setAmount(String(maxAmount > 0 ? maxAmount : 0));
  };

  // const getInputBorderColor = () => {
  //   const value: number = parseFloat(amount);
  //   if (amount === "") return "transparent";
  //   else
  //     return isNaN(value) || value > selectedAssetData?.balance
  //       ? "red"
  //       : "#D6FC3E";
  // };

  return (
    <Layout>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100%",
        }}
      >
        <CopyTradingContainer style={{ marginTop: "3rem" }}>
          {showBlur && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                backdropFilter: "blur(8px)",
                zIndex: 1000,
              }}
            />
          )}
          <TradersContiner>
            <TopCard>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <ProfileCard>
                  <img
                    src={traderData.photo}
                    alt={traderData.name}
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                    }}
                  />
                </ProfileCard>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: "5px",
                      alignItems: "center",
                    }}
                  >
                    <ProSubTitle>{traderData.name}</ProSubTitle>
                    <img
                      src="/verified.svg"
                      alt="verified"
                      style={{
                        height: "16px",
                        width: "16px",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      color: "#BAC2CC",
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "17.4px",
                    }}
                  >
                    Top trader
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  padding: "12px",
                  background: "#28363D",
                  borderRadius: "16px",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "48px",
                  height: "48px",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <GoStarFill
                  style={{
                    width: "60px",
                    height: "60px",
                    color: "#FFE24D",
                  }}
                />
              </div>
            </TopCard>

            <CopyTradingFlexColumn>
              <CustomDropdown
                options={cryptoData.map((crypto) => ({
                  value: crypto.value,
                  label: crypto.label,
                  imageSrc: crypto.imageSrc,
                }))}
                value={selectedAsset.value}
                onChange={handleAssetChange}
                label="Asset"
              />
            </CopyTradingFlexColumn>

            <CopyTradingFlexColumn>
              <CustomDropdown
                label="Leverage"
                options={options}
                value={selectLeverage}
                onChange={handleLeverageChange}
              />
            </CopyTradingFlexColumn>
            <InputGroup
              style={{
                width: "100%",
              }}
            >
              <span
                style={{
                  color: errorMessage ? "red" : "#BAC2CC",
                  fontSize: "11px",
                  fontWeight: 400,
                  lineHeight: "17.4px",
                  marginBottom: "16px",
                }}
              >
                {errorMessage ? (
                  <ErrorMessage>
                    {errorMessage} {""} Add funds to your {""}
                    <Link
                      href="/wallet"
                      style={{
                        color: "yellow",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.textDecoration = "underline";
                        e.currentTarget.style.color = "yellow";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "none";
                      }}
                    >
                      wallet {""}
                    </Link>
                    to continue.
                  </ErrorMessage>
                ) : (
                  "Min. 35 USDT"
                )}
              </span>

              <InputBox
                $isInputValid={amount <= selectedAssetData?.balance}
                style={{
                  background: "#28363D",
                  marginTop: "10px",
                }}
              >
                <Input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="Enter amount"
                  aria-label="Enter amount"
                  onWheel={(e) => e.currentTarget.blur()}
                  min={0}
                  required
                />
                <Currency
                  style={{
                    background: "none",
                    color: "#D6FC3E",
                    userSelect: "none",
                    cursor: "pointer",
                  }}
                  onClick={handleMax}
                >
                  Max
                </Currency>
              </InputBox>
            </InputGroup>

            <CopyTradingFlexColumn style={{ padding: "10px 0 10px 10px" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <CheckBoxContainer
                  type="checkbox"
                  checked={copyTradingChecked}
                  onChange={(e) => setCopyTradingChecked(e.target.checked)}
                />
                <span
                  style={{
                    fontSize: "12px",
                    color: "#575B66",
                  }}
                >
                  I agree to the DollarsApp profit sharing of 10%
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "16px",
                }}
              >
                <CheckBoxContainer
                  type="checkbox"
                  checked={termsChecked}
                  onChange={(e) => setTermsChecked(e.target.checked)}
                />
                <div
                  style={{
                    fontSize: "12px",
                    color: "#575B66",
                  }}
                >
                  I have read and agree to the DollarsApp &nbsp;
                  <span
                    onClick={() => setOpenTermsModal(true)}
                    style={{
                      color: "#D6FC3E",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    Terms of use
                  </span>
                </div>
              </div>
            </CopyTradingFlexColumn>

            <DialogOverlay open={openTermsModal}>
              <DialogContainer>
                <DialogTitle>Copy Trading Terms of Use</DialogTitle>
                <DialogContent>
                  <Typography>
                    Investing in copy trading is highly risky and can result in
                    significant profits or losses. Please be aware that in the
                    event of extreme market volatility, there is a possibility
                    that all the margin balance in your copy trading wallet
                    could be liquidated.
                  </Typography>
                  <Typography>Please note the following:</Typography>
                  <ListContainer>
                    <li>
                      Once a portfolio is created, assets will be automatically
                      transferred from your DollarsApp copy trading account to
                      your Lead Trader&apos;s account.
                    </li>
                    <li>
                      Assets cannot be transferred at any time while the
                      portfolio is active. Once the portfolio has ended, the
                      remaining assets will automatically return to your
                      DollarsApp copy trading account.
                    </li>
                    <li>I agree to the DollarsApp profit sharing of 10%</li>
                  </ListContainer>
                </DialogContent>
                <DialogActions>
                  <ActionButton onClick={() => setOpenTermsModal(false)}>
                    Close
                  </ActionButton>
                </DialogActions>
              </DialogContainer>
            </DialogOverlay>

            <YellowButton
              disabled={!isFormValid()}
              onClick={() => handleOpenModal()}
            >
              Confirm
            </YellowButton>
          </TradersContiner>
        </CopyTradingContainer>
      </div>
      {/* success modal */}
      {openSummaryModal && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: "360px",
            padding: "16px",
            backgroundColor: "#222E34",
            borderRadius: "16px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
            zIndex: 1300,
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "auto",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontSize: "16px",
                color: "#BAC2CC",
                fontWeight: 700,
                lineHeight: "21px",
              }}
            >
              Summary
            </span>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                alignItems: "center",
                top: "10px",
                padding: "10px 10px",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#FFFFFF",
                    lineHeight: "20.83px",
                  }}
                >
                  {amount}
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                  }}
                >
                  Amount utilized
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#FFFFFF",
                    lineHeight: "20.83px",
                  }}
                >
                  10%
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                  }}
                >
                  Profit sharing
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                alignItems: "center",
                top: "10px",
                padding: "10px 10px",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#FFFFFF",
                    lineHeight: "20.83px",
                  }}
                >
                  $<FormatWithSubscriptZeros value={volume} />
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                  }}
                >
                  Margin
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#FFFFFF",
                    lineHeight: "20.83px",
                  }}
                >
                  {selectLeverage}x
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                  }}
                >
                  Leverage
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                alignItems: "center",
                top: "10px",
                gap: "1.5rem",
              }}
            >
              <YellowButton
                onClick={() => handlecloseModal()}
                style={{
                  background: "#D6FC3E26",
                  color: "#D6FC3E",
                  //   hover
                }}
              >
                Cancel
              </YellowButton>
              <YellowButton onClick={() => handleConfirmCopyTrade()}>
                Complete
              </YellowButton>
            </div>
          </div>
          {/* success modal */}
          {openSuccessModal && (
            <AlertModal
              lottieSrc="https://lottie.host/e72ff484-b8fb-45de-aab7-6738a4a06c67/NcKY9kIbMs.lottie"
              message="Your copy trade has been placed successfully"
              buttontext="Close"
              header=""
              onClose={() => setOpenSuccessModal(false)}
              onConfirm={() => setOpenSuccessModal(false)}
              isloading={false}
              loaderMessage=""
            />
          )}
        </div>
      )}
    </Layout>
  );
};

export default CopyTradeSingle;

const DialogOverlay = styled.div<DialogOverlayProps>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.open ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  overflow-y: auto;
  z-index: 1000;
`;
const DialogContainer = styled.div`
  background: white;
  width: 100%;
  max-width: 360px;
  margin: 4rem auto;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #222e34;
  padding: 20px;
`;

const DialogTitle = styled.p`
  font-weight: 900;
  margin: 0;
  text-align: center;
  font-size: 16px;
  /* padding: 14px; */
  /* border-bottom: 1px solid #e0e0e0; */
`;

const DialogContent = styled.div`
  padding: 10px;
`;

const Typography = styled.p`
  margin: 0 0 6px 0;
  padding-bottom: 8px;
`;

const ListContainer = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  padding: 10px 0 0 1rem;
`;

const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 16px;
`;

const ActionButton = styled.button`
  border: none;
  border-radius: 14px;
  padding: 8px 16px;
  background: #d6fc3e;
  color: #000;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;

  &:hover {
    background: #c5e835;
  }
`;

const ErrorMessage = styled.div`
  color: #f83f5b;
  font-size: 12px;
  margin-bottom: -8px;
`;
