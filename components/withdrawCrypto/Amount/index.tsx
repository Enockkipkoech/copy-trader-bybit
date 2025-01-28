import React, { useEffect, useState } from "react";
import {
  Container,
  Currency,
  ErrorMessage,
  FeeItem,
  Input,
  InputGroup,
  Label,
  Title,
} from "./styles";
import { useRouter } from "next/router";
import { isAddress } from "ethers";
import { InputBox, YellowButton } from "@/components/common/common-styles";
import { MdOutlineContentPasteGo } from "react-icons/md";
import { CRYPTO_WALLET, WITHDRAW_CRYPTO } from "@/queries/explore";
import { useMutation, useQuery } from "@apollo/client";
import { Iwallet } from "@/types/wallet";
import toast from "react-hot-toast";
import Loader from "@/components/common/Loader";
import FormatWithSubscriptZeros from "@/utils/decimal-checker";
import { estimateGasFee } from "@/utils/getGasEstimate";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";

const Amount: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();

  const [withdrawalAddress, setWithdrawalAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [showError, setShowError] = useState(false);
  const [txFees, setTxFees] = useState({
    withdrawalFee: 0,
    gasFee: 0,
  });

  //eslint-disable-next-line
  const [loadingGas, setLoadingGas] = useState(false);

  const [sendTokens, { loading: isLoading }] = useMutation(WITHDRAW_CRYPTO);

  const isWalletAddressValid =
    withdrawalAddress?.trim() === "" || isAddress(withdrawalAddress);

  //paste wallet address from clipboard
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setWithdrawalAddress(text);
    } catch (error) {
      console.error("Failed to paste content: ", error);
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
    (asset: Iwallet) => asset.symbol === router.query.symbol
  );

  //check bnb balance to compare with gas fee
  const bnbBalance = balanceData?.myCryptoWallet?.find(
    (asset: Iwallet) => asset.symbol === "BNB"
  );

  //onclick max button set max value of selected asset
  const handleMax = () => {
    const maxAmount =
      selectedAssetData?.balance - (txFees.withdrawalFee + txFees.gasFee);
    setAmount(String(maxAmount > 0 ? maxAmount : 0));
  };

  //   console.log(selectedAssetData.address);

  const handleContinue = async () => {
    // const numAmount = parseFloat(amount);

    // setShowError(false);
    // router.push(`/withdraw/${router.query.symbol}/track`);
    try {
      if (!amount || !withdrawalAddress) {
        toast.error("Please fill all fields");
        return;
      }

      if (selectedAssetData?.balance < parseFloat(amount)) {
        setShowError(true);
        return;
      }

      if (!isWalletAddressValid) {
        toast.error("Invalid Wallet Address");
        return;
      }

      if (withdrawalAddress === user?.pkAddress) {
        toast.error("You cannot send to your own address");
        return;
      }

      const body = {
        amount: amount.toString(),
        to: withdrawalAddress,
        token: selectedAssetData.address,
      };

      const { data } = await sendTokens({
        variables: {
          data: body,
        },
      });
      if (data && data.withdrawCrypto) {
        // console.log("Send result:", data.withdrawCrypto);
        toast.success("Tokens sent successfully");
      } else {
        console.error("No data returned from the send token mutation.");
        toast.error("Error sending tokens");
      }
      // router.push(`/withdraw/${router.query.symbol}/track`);
      setTimeout(() => {
        // router.push(`/withdraw/${router.query.symbol}/track`);
        router.push(`/wallet`);
      }, 1000); // Delay in milliseconds (2 seconds)
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || "An error occurred, please try again");
      } else {
        console.error("Verify Error:", error);
      }
    }
  };

  //estimateGasFee

  useEffect(() => {
    if (
      selectedAssetData &&
      isAddress(withdrawalAddress) &&
      amount.trim() !== ""
    ) {
      async function getGasEstimate() {
        setLoadingGas(true);
        const gasFee = await estimateGasFee({
          amount: amount,
          from: selectedAssetData.address,
          toAddress: withdrawalAddress,
          tokenSymbol: router.query.symbol as string,
          tokenAddress: selectedAssetData.address,
        });
        if (gasFee?.success) {
          setLoadingGas(false);
          setTxFees({
            gasFee: parseFloat(gasFee.gasPrice),
            withdrawalFee: parseFloat(amount) * 0.001,
          });
        } else {
          setLoadingGas(false);
          setTxFees({
            gasFee: 0,
            withdrawalFee: parseFloat(amount) * 0.001,
          });
        }
      }

      getGasEstimate();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [withdrawalAddress, amount, router.query.symbol]);

  return (
    <Container>
      <Title>Withdraw&nbsp;{router.query.symbol}</Title>
      <InputGroup>
        <Label>
          <span
            style={{
              color: isWalletAddressValid ? "" : "red",
            }}
          >
            {isWalletAddressValid ? "Enter Address" : "Invalid Wallet Address"}
          </span>
        </Label>
        <InputBox $isInputValid={isWalletAddressValid}>
          <Input
            type="text"
            value={withdrawalAddress}
            onChange={(e) => setWithdrawalAddress(e.target.value)}
            placeholder="Enter withdrawal address"
            aria-label="Enter Withdrawal address"
            required
          />
          <MdOutlineContentPasteGo
            className="icon"
            size={20}
            title="paste address"
            onClick={handlePaste}
          />
        </InputBox>
      </InputGroup>

      <InputGroup>
        <Label>
          <span>Enter Amount</span>
          {/* <span>Min. 35 USDT</span> */}
        </Label>
        <InputBox $isInputValid={true}>
          <Input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setShowError(false);
              setTxFees({
                withdrawalFee: parseFloat(e.target.value) * 0.001,
                gasFee: 0,
              });
            }}
            placeholder="Enter amount to withdraw"
            aria-label="Enter amount to withdraw"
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

      <FeeItem>
        <span>Network Fees</span>
        <span>{txFees.gasFee}&nbsp;BNB</span>
      </FeeItem>

      <FeeItem>
        <span>Withdrawal Fees</span>
        <span>
          <FormatWithSubscriptZeros value={Number(amount) * 0.001} />
          &nbsp;{router.query.symbol}
        </span>
      </FeeItem>
      {(showError || parseFloat(bnbBalance?.balance) < txFees.gasFee) && (
        <ErrorMessage>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z"
              fill="#FF3B30"
            />
          </svg>
          <span>
            {parseFloat(bnbBalance?.balance) < txFees.gasFee
              ? "Insufficient BNB for gas fee"
              : "Insufficient Funds"}
          </span>
        </ErrorMessage>
      )}
      {/* <BottomContainer> */}
      <YellowButton onClick={handleContinue}>
        {isLoading ? <Loader loaderMsg="withdrawing..." /> : "Withdraw"}
      </YellowButton>
      {/* </BottomContainer> */}
    </Container>
  );
};
export default Amount;
