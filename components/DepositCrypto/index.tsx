// components/DepositCrypto/DepositUSDT/index.tsx
import React, { useEffect, useRef, useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import { QRCodeCanvas } from "qrcode.react";
import {
  PageContainer,
  Title,
  SelectorWrapper,
  QRCodeWrapper,
  QRBorder,
  AddressBar,
  Address,
  CopyButton,
  Warning,
  QRCodeContainer,
} from "./styles";
import CryptoSelector from "../CryptoSelector";
import { useAuth } from "@/context/auth-provider-and-protected-route/Authprovider";
import toast from "react-hot-toast";
import { IoIosShareAlt } from "react-icons/io";
import { MdErrorOutline } from "react-icons/md";
import { Zoom } from "react-awesome-reveal";

type NetworkType = "Polygon" | "BSC" | "Ethereum";

interface WalletAddresses {
  [key: string]: string;
  Polygon: string;
  BSC: string;
  Ethereum: string;
}

interface NetworkIcons {
  [key: string]: string;
  Polygon: string;
  BSC: string;
  Ethereum: string;
}

//dummy wallet addresses
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const WALLET_ADDRESSES: WalletAddresses = {
  Polygon: "0x256d8f7a1b3d9e23f2c782eb7f1f782e7d7s87",
  BSC: "0x4a89d2b8c76e4f796e3f06f8983f3c2881d7r92",
  Ethereum: "0x9c45e7b2f8d4a6b9c1d2e3f4a5b6c7d8e9f0a1",
};

//dummy network icons
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const NETWORK_ICONS: NetworkIcons = {
  BSC: "/bnb.svg",
  Polygon: "/polygon-icon.svg",
  Ethereum: "/eth.svg",
};

const DepositUSDT: React.FC = () => {
  const { user } = useAuth();
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkType>("BSC");
  const [selectedCrypto, setSelectedCrypto] = useState<string>("USDT");
  // const currentAddress = WALLET_ADDRESSES[selectedNetwork];
  const [currentAddress, setCurrentAddress] = useState<string>("");
  const [canShare, setCanShare] = useState(true);
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (user) {
      setCurrentAddress(user.pkAddress);
    }
  }, [user]);

  const handleSelect = (crypto: string, network: NetworkType) => {
    setSelectedNetwork(network);
    setSelectedCrypto(crypto);
  };

  const handleCopyAddress = () => {
    try {
      navigator.clipboard.writeText(currentAddress);
      toast.success("Address copied to clipboard");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || "An error occurred, please try again");
      }
    }
  };

  const handleShareAddress = async () => {
    if (qrCanvasRef.current) {
      const qrDataURL = qrCanvasRef.current.toDataURL("image/png");
      try {
        const shareData: ShareData = {
          title: "Deposit Address",
          text: `${currentAddress}`,
          files: [
            new File(
              [await (await fetch(qrDataURL)).blob()],
              `${currentAddress}.png`,
              {
                type: "image/png",
              }
            ),
          ],
        };

        if (navigator.canShare && navigator.canShare(shareData)) {
          await navigator.share(shareData);
        } else {
          toast.error("Sharing is not supported on this device.");
        }
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message || "An error occurred, please try again");
        }
      }
    }
  };

  useEffect(() => {
    if (!navigator.canShare) {
      setCanShare(false);
    }
  }, []);

  return (
    <PageContainer>
      <Title>Deposit crypto</Title>

      <SelectorWrapper>
        <CryptoSelector
          selectedCrypto="USDT"
          selectedNetwork={selectedNetwork}
          onSelect={handleSelect}
        />
      </SelectorWrapper>

      <QRCodeWrapper>
        <Zoom triggerOnce style={{ zIndex: 1 }} cascade>
          <QRBorder>
            <QRCodeContainer>
              <QRCodeCanvas
                ref={qrCanvasRef}
                value={currentAddress}
                size={235}
                level="H"
                marginSize={4}
                bgColor="#FFFFFF"
                fgColor="#000000"
                imageSettings={{
                  src: `/currency/${selectedCrypto.toUpperCase()}.svg`,
                  height: 40,
                  width: 40,
                  excavate: true,
                }}
              />
            </QRCodeContainer>
            <AddressBar>
              <Address>{`${currentAddress.slice(0, 6)}...${currentAddress.slice(
                -4
              )}`}</Address>
              <CopyButton onClick={handleCopyAddress}>
                <IoCopyOutline size={18} />
              </CopyButton>

              {canShare && (
                <CopyButton onClick={handleShareAddress}>
                  <IoIosShareAlt size={18} />
                </CopyButton>
              )}
            </AddressBar>
          </QRBorder>
          <Warning>
            <MdErrorOutline size={20} color={"yellow"} />
            <p>
              Only send {selectedCrypto} via the {selectedNetwork} network to
              avoid permanent loss
            </p>
          </Warning>
        </Zoom>
      </QRCodeWrapper>
    </PageContainer>
  );
};

export default DepositUSDT;
