import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const DeployPayFlowModule = buildModule("DeployPayFlow", (m) => {
  // Deploy UserRegistry first
  const userRegistry = m.contract("UserRegistry", []);

  // Deploy SmartWallet implementation contract
  const smartWallet = m.contract("SmartWallet", []);

  // Deploy WalletFactory with UserRegistry address
  const walletFactory = m.contract("WalletFactory", [userRegistry]);

  // Deploy PaymentProcessor with both addresses
  const paymentProcessor = m.contract("PaymentProcessor", [userRegistry, walletFactory]);

  return { userRegistry, smartWallet, walletFactory, paymentProcessor };
});

export default DeployPayFlowModule;
