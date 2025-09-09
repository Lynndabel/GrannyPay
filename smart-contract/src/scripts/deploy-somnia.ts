import { network } from "hardhat";
import { writeFileSync } from "fs";
import { join } from "path";

async function main() {
  console.log("Deploying contracts to Somnia Testnet...");
  
  const { viem } = await network.connect({
    network: "somniaTestnet",
    chainType: "l1",
  });

  const publicClient = await viem.getPublicClient();
  const [deployerClient] = await viem.getWalletClients();
  
  console.log("Deploying contracts with the account:", deployerClient.account.address);
  
  const balance = await publicClient.getBalance({
    address: deployerClient.account.address,
  });
  console.log("Account balance:", balance.toString());

  // Deploy UserRegistry
  console.log("Deploying UserRegistry...");
  const userRegistryHash = await deployerClient.deployContract({
    abi: [], // Will be filled by Hardhat
    bytecode: "0x", // Will be filled by Hardhat
    account: deployerClient.account,
  });
  
  const userRegistryReceipt = await publicClient.waitForTransactionReceipt({
    hash: userRegistryHash,
  });
  const userRegistryAddress = userRegistryReceipt.contractAddress;
  console.log("UserRegistry deployed to:", userRegistryAddress);

  // Deploy WalletFactory
  console.log("Deploying WalletFactory...");
  const walletFactoryHash = await deployerClient.deployContract({
    abi: [], // Will be filled by Hardhat
    bytecode: "0x", // Will be filled by Hardhat
    account: deployerClient.account,
    args: [userRegistryAddress],
  });
  
  const walletFactoryReceipt = await publicClient.waitForTransactionReceipt({
    hash: walletFactoryHash,
  });
  const walletFactoryAddress = walletFactoryReceipt.contractAddress;
  console.log("WalletFactory deployed to:", walletFactoryAddress);

  // Deploy PaymentProcessor
  console.log("Deploying PaymentProcessor...");
  const paymentProcessorHash = await deployerClient.deployContract({
    abi: [], // Will be filled by Hardhat
    bytecode: "0x", // Will be filled by Hardhat
    account: deployerClient.account,
    args: [userRegistryAddress, walletFactoryAddress],
  });
  
  const paymentProcessorReceipt = await publicClient.waitForTransactionReceipt({
    hash: paymentProcessorHash,
  });
  const paymentProcessorAddress = paymentProcessorReceipt.contractAddress;
  console.log("PaymentProcessor deployed to:", paymentProcessorAddress);

  // Save deployment info
  const deploymentInfo = {
    network: "somnia-testnet",
    chainId: 50312,
    deployer: deployerClient.account.address,
    deploymentTime: new Date().toISOString(),
    contracts: {
      UserRegistry: userRegistryAddress,
      WalletFactory: walletFactoryAddress,
      PaymentProcessor: paymentProcessorAddress
    }
  };

  const deploymentPath = join(process.cwd(), "deployments", "somnia-testnet.json");
  writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log("Deployment info saved to", deploymentPath);
  
  console.log("\n=== Deployment Summary ===");
  console.log("Network: Somnia Testnet");
  console.log("Chain ID: 50312");
  console.log("Deployer:", deployerClient.account.address);
  console.log("UserRegistry:", userRegistryAddress);
  console.log("WalletFactory:", walletFactoryAddress);
  console.log("PaymentProcessor:", paymentProcessorAddress);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
