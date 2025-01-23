import { YellowButton } from "@/components/common/common-styles";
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
import { useFavoriteTraders } from "@/context/AddTradeToFav";
import { COPY_THE_TRADER_MUTATION } from "@/queries/payment";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { useMutation } from "@apollo/client";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { IoIosStarOutline } from "react-icons/io";
import { IoStar } from "react-icons/io5";
import styled from "styled-components";

interface DialogOverlayProps {
  open: boolean;
}
const cryptoData = [
  { code: "USDT", label: "USDT", imageSrc: "/usdt.svg" },
  { code: "BTC", label: "BTC", imageSrc: "/btc.png" },
  { code: "ETH", label: "ETH", imageSrc: "/eth.png" },
  { code: "BNB", label: "BNB", imageSrc: "/bnb.svg" },
  { code: "USDC", label: "USDC", imageSrc: "/usdc.webp" },
];

const CopyTradeSingle = () => {
  const [amount, setAmount] = useState("");
  const [copyTradingChecked, setCopyTradingChecked] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);
  const [openTermsModal, setOpenTermsModal] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [selectLeverage, setSelectLeverage] = useState("1");
  const [showBlur, setShowBlur] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openSummaryModal, setOpenSummaryModal] = useState(false);
  const [selectLock, setSelectLock] = useState("2");
  const [isTraderCopied, setIsTraderCopied] = useState(false);
  const [redirectToReceiptTrade, setRedirectToReceiptTrade] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(cryptoData[0]);
  const { favoriteTraders, toggleFavoriteTrader } = useFavoriteTraders();

  const handleAssetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCode = e.target.value;
    const asset = cryptoData.find((crypto) => crypto.code === selectedCode);
    setSelectedAsset(asset!);
  };
  // const [type, setType] = useState("crypto");

  const router = useRouter();
  const searchParams = useSearchParams();
  const trader = searchParams.get("trader");
  const traderData = trader ? JSON.parse(trader) : null;

  console.log("traderDAta: ", traderData);

  const [copyTheTrader, { error: copyTheTraderError }] = useMutation(
    COPY_THE_TRADER_MUTATION
  );

  const getInputBorderColor = () => {
    const value: number = parseFloat(amount);
    if (amount === "") return "transparent";
    else return isNaN(value) || value > 0 ? "yellow" : "transparent";
  };

  const volume = parseFloat(
    (parseFloat(amount) * parseFloat(selectLeverage)).toString()
  );

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };
  const handleLeverageChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectLeverage(event.target.value);
  };
  const isFormValid = () => {
    const amountValue = parseFloat(amount);
    return (
      selectLeverage &&
      amountValue > 0 &&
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
      console.log("Error: ", error);
      toast.error(
        copyTheTraderError?.message ||
          "Insufficient balance in your account. Please top update and try again later"
      );
      setOpenSuccessModal(false);
      router.push("/wallet");
    } finally {
      setIsClicked(false);
      handlecloseModal();
      // setOpenSuccessModal(false);
      setSelectLock("2");
    }
  };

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
                  <ProSubTitle>{traderData.name}</ProSubTitle>
                  <span
                    style={{
                      color: "#BAC2CC",
                      //   fontFamily: "DM Sans",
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
                onClick={() =>
                  traderData.id && toggleFavoriteTrader(traderData.id)
                }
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
                {traderData.id && favoriteTraders.has(traderData.id) ? (
                  <IoStar
                    style={{
                      width: "60px",
                      height: "60px",
                      color: "#FFE24D",
                    }}
                  />
                ) : (
                  <IoIosStarOutline
                    style={{
                      width: "60px",
                      height: "60px",
                      color: "#FFE24D",
                    }}
                  />
                )}
              </div>
            </TopCard>
            <CopyTradingFlexColumn>
              <label
                htmlFor="assets"
                style={{
                  fontSize: "12px",
                  padding: "3px",
                  color: "#BAC2CC",
                  display: "flex",
                  lineHeight: "16px",
                  fontWeight: "400",
                  fontFamily: "DM Sans",
                }}
              >
                Asset
              </label>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  background: "#28363D",
                  borderRadius: "10px",
                  padding: "10px",
                  fontFamily: "DM Sans",
                  color: "#8B9199",
                  height: "52px",
                  gap: "10px",
                }}
              >
                <select
                  value={selectedAsset.code}
                  onChange={handleAssetChange}
                  style={{
                    width: "100%",
                    fontSize: "12px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#28363D",
                    color: "#8B9199",
                    outline: "none",
                    appearance: "none",
                    padding: "10px",
                    backgroundImage: `url(${selectedAsset.imageSrc}), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`,
                    backgroundSize: "20px 20px, 40px 40px",
                    backgroundRepeat: "no-repeat, no-repeat",
                    backgroundPosition: "10px center, right 8px center",
                    paddingLeft: "40px",
                    cursor: "pointer",
                    fontFamily: "DM Sans",
                  }}
                >
                  {cryptoData.map((crypto) => (
                    <option key={crypto.code} value={crypto.code}>
                      {crypto.label}
                    </option>
                  ))}
                </select>
              </div>
            </CopyTradingFlexColumn>
            <CopyTradingFlexColumn>
              <label
                htmlFor="leverage"
                style={{
                  fontSize: "12px",
                  padding: "3px",
                  color: "#BAC2CC",
                  display: "flex",
                  lineHeight: "16px",
                  fontWeight: "400",
                  fontFamily: "DM Sans",
                }}
              >
                Leverage
              </label>
              <select
                id="leverage"
                value={selectLeverage}
                onChange={handleLeverageChange}
                style={{
                  width: "100%",
                  fontSize: "12px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#28363D",
                  padding: "12px",
                  marginTop: "2px",
                  color: "#8B9199",
                  lineHeight: "14px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  appearance: "none",
                  paddingRight: "30px",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23575B66'%3E%3Cpath d='M6 8l4 4 4-4z'/%3E%3C/svg%3E")`, // Custom arrow icon
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 18px top 50%",
                  backgroundColor: "#28363D",
                  fontFamily: "DM Sans",
                  backgroundSize: " 40px 40px",
                  cursor: "pointer",
                  outline: "none",
                  height: "52px",
                }}
              >
                <option value="1" id="options">
                  Trade 1 for 1
                </option>
                <option value="3" id="options">
                  3x
                </option>
                <option value="5" id="options">
                  5x
                </option>
              </select>
            </CopyTradingFlexColumn>

            <CopyTradingFlexColumn>
              <label
                htmlFor="input-items"
                style={{
                  fontSize: "12px",
                  padding: "3px",
                  color: "#BAC2CC",
                  display: "flex",
                  lineHeight: "21px",
                  fontWeight: "400",
                  fontFamily: "DM Sans",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Amount</span>
                  <span>Min. 35 USD</span>
                </div>
              </label>
              <input
                id="input-items"
                type="text"
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.00"
                style={{
                  fontSize: "12px",
                  borderRadius: "10px",
                  border: `1px solid ${getInputBorderColor()}`,
                  outline: "none",
                  padding: "12px",
                  marginTop: "2px",
                  background: "#28363D",
                  color: "#8B9199",
                  lineHeight: "14px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  width: "100%",
                  fontFamily: "DM Sans",
                  height: "52px",
                }}
              />
            </CopyTradingFlexColumn>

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
                    fontFamily: "DM Sans",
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
                    fontFamily: "DM Sans",
                  }}
                >
                  I have read and agree to the DollarsApp &nbsp;
                  <span
                    onClick={() => setOpenTermsModal(true)}
                    style={{
                      color: "#1E90FF",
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
                fontFamily: "DM Sans",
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
                    fontFamily: "DM Sans",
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
                    // fontFamily: "DM Sans",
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
                  {selectLock}
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                    fontFamily: "DM Sans",
                  }}
                >
                  Lock Days
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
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
                  $<FormatWithSubscriptZeros value={volume} />
                </span>
                <span
                  style={{
                    fontWeight: 400,
                    fontSize: "12px",
                    color: "#BAC2CC",
                    fontFamily: "DM Sans",
                  }}
                >
                  Vol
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
                    fontFamily: "DM Sans",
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
              imageSrc="/success.png"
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
  font-family: "DM Sans";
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
  font-family: "DM Sans", sans-serif;
  margin: 0 0 6px 0;
  padding-bottom: 8px;
`;

const ListContainer = styled.ol`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-family: "DM Sans", sans-serif;
  padding: 10px 0 0 1rem;
`;

const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 16px;
`;

const ActionButton = styled.button`
  font-family: "DM Sans", sans-serif;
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
