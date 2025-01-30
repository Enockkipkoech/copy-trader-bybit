import { YellowButton } from "@/components/common/common-styles";
import Layout from "@/components/Layout";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { TfiExchangeVertical } from "react-icons/tfi";
import BuySellModal from "@/components/Modals/BuySellModal";
import { useMutation } from "@apollo/client";
import { BUY_SELL_QUERY } from "@/queries/buy-sell";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import { CONVERTER_QUERY } from "@/queries/converter";

interface Token {
  symbol: string;
  name: string;
  image: string;
  balance: number;
  style?: React.CSSProperties;
}

interface BuySellResponse {
  amount: string;
  fee: string;
  invoiceNumber: string;
  price: string;
  quantity: string;
  token: string | null;
  totalQuantity: string;
}

interface BuySellInput {
  amount: string;
  token: string;
  type: string;
}

interface TokenPriceResponse {
  getTokenPrice: {
    price: string;
    symbol: string;
  };
}

interface GetTokenPriceInput {
  data: {
    symbol: string;
  };
}

const Tokens: Token[] = [
  {
    symbol: "USDT",
    name: "Tether",
    image: "/currency/USDT.svg",
    balance: 1000,
  },
  {
    symbol: "USD",
    name: "US Dollar",
    image: "/currency/USD.svg",
    balance: 2,
    style: {
      background: "#364852",
      padding: "5px",
    },
  },
];

// const exchangeRate = 1.06;

const UsdUsdtSwap = () => {
  const router = useRouter();
  const [isSwapped, setIsSwapped] = useState(false);
  const [fromAmount, setFromAmount] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  

  const [getTokenPrice] = useMutation<TokenPriceResponse, GetTokenPriceInput>(
    CONVERTER_QUERY,
    {
      onCompleted: (data) => {
        const rate = parseFloat(data.getTokenPrice.price);
        setExchangeRate(rate);
      },
      onError: (error) => {
        console.error("Failed to fetch exchange rate:", error);
        toast.error("Failed to fetch exchange rate");
      },
    }
  );

  useEffect(() => {
    getTokenPrice({
      variables: {
        data: {
          symbol: "USDT",
        },
      },
    });
  }, [getTokenPrice]);

  const [executeBuySell, { loading }] = useMutation<
    { BuySell: BuySellResponse },
    { data: BuySellInput }
  >(BUY_SELL_QUERY, {
    onCompleted: () => {
      toast.success(
        `Successfully ${isSwapped ? "sold" : "bought"} ${fromAmount} USDT`
      );
      handlecloseModal();
      setFromAmount("");
      router.push("/wallet");
    },
    onError: (error) => {
      const errorMessage = error.message || "Transaction failed";
      setError(errorMessage);
      toast.error(errorMessage);

      if (errorMessage.toLowerCase().includes("insufficient")) {
        handlecloseModal();
        router.push("/usd-usdt-swap");
      }
    },
  });

  const handleSwap = () => {
    setIsSwapped(!isSwapped);
    setError(null);
  };

  const handleFromAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFromAmount(value);
      setError(null);
    }
  };

  const handleOpenModal = () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    if (!exchangeRate) {
      setError("Exchange rate not available");
      return;
    }
    setOpenModal(true);
  };

  const handlecloseModal = () => {
    setOpenModal(false);
  };

  const handleConfirm = async () => {
    const side = isSwapped ? "SELL" : "BUY";
    try {
      await executeBuySell({
        variables: {
          data: {
            amount: fromAmount,
            token: "0x55d398326f99059ff775485246999027b3197955",
            type: side,
          },
        },
      });
    } catch (err) {
      console.error("Transaction error:", err);
    }
  };



  const fromToken = isSwapped ? Tokens[0] : Tokens[1];
  const toToken = isSwapped ? Tokens[1] : Tokens[0];
  const toAmount = exchangeRate
    ? (Number(fromAmount) * exchangeRate).toFixed(4)
    : "0.0000";
  const side = isSwapped ? "Sell" : "Buy";


  return (
    <Layout>
      <SwapWrapper>
        <div className="innerContainer">
          <h1>{side} USDT</h1>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div className="item">
              <p>{isSwapped ? "To" : "From"}</p>
              <div
                className="flex-row"
                style={{ justifyContent: "space-between" }}
              >
                <div className="flex-row">
                  <img
                    src={fromToken.image}
                    alt={fromToken.name}
                    style={fromToken.symbol === "USD" ? fromToken.style : {}}
                  />
                  {fromToken.symbol}
                </div>
                <input
                  type="text"
                  value={fromAmount}
                  placeholder="0.00"
                  onChange={handleFromAmountChange}
                  className="input"
                  disabled={loading}
                />
              </div>
              <span>{fromToken.name}</span>
            </div>

            <div className="switcher" onClick={handleSwap}>
              <TfiExchangeVertical size={16} color="#fff" />
            </div>

            <div className="item">
              <p>{isSwapped ? "From" : "To"}</p>
              <div
                className="flex-row"
                style={{ justifyContent: "space-between" ,color:"#fff"}}
              >
                <div className="flex-row">
                  <img
                    src={toToken.image}
                    alt={toToken.name}
                    style={toToken.symbol === "USD" ? toToken.style : {}}
                  />
                  {toToken.symbol}
                </div>
                <div className="readOnly">{toAmount}</div>
              </div>
              <span>{toToken.name}</span>
            </div>
          </div>

          <div className="x" style={{color:"#fff"}}>1 USDT = {exchangeRate.toFixed(4)} USD</div>

          {error && <div className="error">{error}</div>}

          <YellowButton
            onClick={handleOpenModal}
            disabled={loading || !fromAmount}
          >
            {loading ? "Processing..." : side}
          </YellowButton>

          {openModal && (
            <BuySellModal
              onClose={handlecloseModal}
              onConfirm={handleConfirm}
              amountFrom={fromAmount}
              amountTo={toAmount}
              fee={0.001}
              rate={exchangeRate}
              tokenFrom={fromToken.symbol}
              tokenTo={toToken.symbol}
              imgSrcFrom={fromToken.image}
              imgSrcTo={toToken.image}
            />
          )}
        </div>
      </SwapWrapper>
    </Layout>
  );
};

export default UsdUsdtSwap;

const SwapWrapper = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  h1: {
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
  },
  p: {
    color: "#707A83",
    fontSize: "14px",
    fontWeight: "400",
  },
  span: {
    color: "#707A83",
    fontSize: "12px",
    fontWeight: "400",
  },

  ".error": {
    color: "#ff4d4f",
    fontSize: "14px",
    marginTop: "10px",
    textAlign: "center",
  },

  ".innerContainer": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    background: "#222E34",
    width: "100%",
    minHeight: "400px",
    borderRadius: "10px",
    padding: "20px",
    gap: "20px",

  },

  ".item": {
    display: "flex",
    flexDirection: "column",
    background: "#28363D",
    width: "100%",
    minHeight: "105px",
    borderRadius: "10px",
    padding: "20px",
    gap: "10px",
  },

  ".switcher": {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    background: "#364852",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",

    "&:hover": {
      background: "#36485299",
    },
    "&:active": {
      background: "#2D3B42",
    },
  },

  ".flex-row": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    color: "#fff",

    img: {
      width: "30px",
      height: "30px",
      marginRight: "10px",
      borderRadius: "50%",
    },
  },

  input: {
    display: "flex",
    outline: "none",
    border: "none",
    background: "transparent",
    fontSize: "16px",
    width: "30%",
    color: "#fff",
    textAlign: "right",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "textfield",
    padding: "5px",

    "&:disabled": {
      opacity: 0.5,
      cursor: "not-allowed",
    },

    "&::-webkit-outer-spin-button": {
      WebkitAppearance: "none",
      margin: 0,
    },
    "&::-webkit-inner-spin-button": {
      WebkitAppearance: "none",
      margin: 0,
    },
    "&:focus": {
      outline: "none",
      color: "#fff",
      background: "#364852",
      borderRadius: "5px",
    },
    "&:hover": {
      outline: "none",
      color: "#fff",
      background: "#364852",
      borderRadius: "5px",
    },

    ".readOnly": {
      fontSize: "16px",
      color: "#fff",
      textAlign: "right",
    },

    ".x": {
      fontSize: "14px",
      color: "#fff",
    },

    ".max": {
      fontSize: "14px",
      color: "#fff",
      background: "#364852",
      padding: "5px",
      borderRadius: "5px",
      cursor: "pointer",
      "&:hover": {
        background: "#36485299",
      },
      "&:active": {
        background: "#2D3B42",
      },
    },
  },
}));
