import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(
  "https://bsc-dataseed.binance.org/"
);

// ERC-20 ABI
const ERC20_ABI = [
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "function transfer(address to, uint256 amount) public returns (bool)",
  "function balanceOf(address account) public view returns (uint256)",
];

interface EstimateGasFeeProps {
  from: string;
  toAddress: string;
  amount: string;
  tokenSymbol: string;
  tokenAddress?: string;
  decimals?: number;
}
export const estimateGasFee = async ({
  from,
  toAddress,
  amount,
  tokenSymbol,
  tokenAddress,
  decimals = 18,
}: EstimateGasFeeProps) => {
  try {
    if (!toAddress || !amount || !tokenSymbol || !from) {
      throw new Error("Invalid input");
    }

    //amount in wei
    const amountInWei = ethers.parseUnits(amount, decimals);

    // Get the contract instance
    if (tokenAddress && tokenSymbol !== "BNB") {
      const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);

      // Create transaction request object for the transfer
      const txRequest = {
        to: toAddress,
        data: contract.interface.encodeFunctionData("transfer", [
          toAddress,
          amountInWei,
        ]),
      };

      // Estimate gas fee
      const gasPrice = await provider.estimateGas(txRequest);

      // Convert gas price to BNB
      const gasPriceInBNB = ethers.formatUnits(gasPrice, "gwei");

      return {
        gasPrice: gasPriceInBNB,
        success: true,
      };
    } else if (tokenSymbol === "BNB") {
      // BNB Transfer
      const txRequest = {
        from,
        to: toAddress,
        value: amountInWei,
      };

      // Estimate gas limit
      const gasPrice = await provider.estimateGas(txRequest);
      // Convert gas price to BNB
      const gasPriceInBNB = ethers.formatUnits(gasPrice, "gwei");

      return {
        gasPrice: gasPriceInBNB,
        success: true,
      };
    }
  } catch (error) {
    return {
      gasPrice: "0",
      success: false,
      error: error instanceof Error ? error.message : "An error occurred",
    };
  }
};
