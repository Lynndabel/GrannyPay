// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/UserRegistry.sol";
import "../src/WalletFactory.sol";
import "../src/SmartWallet.sol";
import "../src/PaymentProcessor.sol";

contract SimpleDeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Deploy contracts one by one to avoid transaction size issues
        console.log("1. Deploying UserRegistry...");
        UserRegistry userRegistry = new UserRegistry();
        console.log("UserRegistry:", address(userRegistry));
        
        vm.stopBroadcast();
        
        // Start new broadcast for next contract
        vm.startBroadcast(deployerPrivateKey);
        
        console.log("2. Deploying WalletFactory...");
        WalletFactory walletFactory = new WalletFactory(address(userRegistry));
        console.log("WalletFactory:", address(walletFactory));
        console.log("SmartWallet Implementation:", walletFactory.smartWalletImplementation());
        
        vm.stopBroadcast();
        
        // Start new broadcast for next contract
        vm.startBroadcast(deployerPrivateKey);
        
        console.log("3. Deploying PaymentProcessor...");
        PaymentProcessor paymentProcessor = new PaymentProcessor(
            address(walletFactory),
            address(userRegistry)
        );
        console.log("PaymentProcessor:", address(paymentProcessor));
        
        vm.stopBroadcast();
        
        // Start new broadcast for configuration
        vm.startBroadcast(deployerPrivateKey);
        
        console.log("4. Setting deployment fee...");
        walletFactory.setDeploymentFee(1000000000000000); // 0.001 ETH
        
        vm.stopBroadcast();
        
        // Start new broadcast for username reservation
        vm.startBroadcast(deployerPrivateKey);
        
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
        
        vm.stopBroadcast();
        
        console.log("\n=== ALL DEPLOYED ===");
        console.log("UserRegistry:", address(userRegistry));
        console.log("WalletFactory:", address(walletFactory));
        console.log("SmartWallet Implementation:", walletFactory.smartWalletImplementation());
        console.log("PaymentProcessor:", address(paymentProcessor));
    }
}
