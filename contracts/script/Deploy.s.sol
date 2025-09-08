// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/UserRegistry.sol";
import "../src/WalletFactory.sol";
import "../src/SmartWallet.sol";
import "../src/PaymentProcessor.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        // 1. Deploy UserRegistry
        console.log("1. Deploying UserRegistry...");
        UserRegistry userRegistry = new UserRegistry();
        console.log("UserRegistry:", address(userRegistry));
        
        // 2. Deploy WalletFactory
        console.log("2. Deploying WalletFactory...");
        WalletFactory walletFactory = new WalletFactory(address(userRegistry));
        console.log("WalletFactory:", address(walletFactory));
        console.log("SmartWallet Implementation:", walletFactory.smartWalletImplementation());
        
        // 3. Deploy PaymentProcessor using the factory or implementation address
        console.log("3. Deploying PaymentProcessor...");
        PaymentProcessor paymentProcessor = new PaymentProcessor(
            address(walletFactory), // Use factory address instead of sample wallet
            address(userRegistry)
        );
        console.log("PaymentProcessor:", address(paymentProcessor));
        
        // 4. Set deployment fee
        console.log("4. Setting deployment fee...");
        walletFactory.setDeploymentFee(1000000000000000); // 0.001 ETH
        
        // 5. Reserve usernames
        console.log("5. Reserving usernames...");
        string[] memory usernames = new string[](8);
        usernames[0] = "admin";
        usernames[1] = "root";
        usernames[2] = "system";
        usernames[3] = "wallet";
        usernames[4] = "support";
        usernames[5] = "help";
        usernames[6] = "api";
        usernames[7] = "bot";
        userRegistry.reserveUsernames(usernames);
        
        // 6. Optional: Create a sample wallet through the factory
        console.log("6. Creating sample wallet through factory...");
        // This would be done by calling walletFactory.createWallet() if needed
        
        vm.stopBroadcast();
        
        console.log("\n=== ALL DEPLOYED ===");
        console.log("UserRegistry:", address(userRegistry));
        console.log("WalletFactory:", address(walletFactory));
        console.log("SmartWallet Implementation:", walletFactory.smartWalletImplementation());
        console.log("PaymentProcessor:", address(paymentProcessor));
    }
}