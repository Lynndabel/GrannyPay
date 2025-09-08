// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/PaymentProcessor.sol";
import "../src/UserRegistry.sol";
import "../src/WalletFactory.sol";

contract SomniaDeploy is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployer = vm.addr(deployerPrivateKey);
        
        console.log("Deploying contracts to Somnia Testnet...");
        console.log("Deployer address:", deployer);
        console.log("Deployer balance:", deployer.balance);
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Deploy UserRegistry
        UserRegistry userRegistry = new UserRegistry();
        console.log("UserRegistry deployed at:", address(userRegistry));
        
        // Deploy WalletFactory
        WalletFactory walletFactory = new WalletFactory();
        console.log("WalletFactory deployed at:", address(walletFactory));
        
        // Deploy PaymentProcessor
        PaymentProcessor paymentProcessor = new PaymentProcessor(
            address(userRegistry),
            address(walletFactory)
        );
        console.log("PaymentProcessor deployed at:", address(paymentProcessor));
        
        vm.stopBroadcast();
        
        // Save deployment addresses
        string memory deploymentInfo = string(abi.encodePacked(
            '{\n',
            '  "network": "somnia-testnet",\n',
            '  "chainId": 2025,\n',
            '  "deployer": "', vm.toString(deployer), '",\n',
            '  "deploymentTime": "', vm.toString(block.timestamp), '",\n',
            '  "contracts": {\n',
            '    "UserRegistry": "', vm.toString(address(userRegistry)), '",\n',
            '    "WalletFactory": "', vm.toString(address(walletFactory)), '",\n',
            '    "PaymentProcessor": "', vm.toString(address(paymentProcessor)), '"\n',
            '  }\n',
            '}'
        ));
        
        vm.writeFile("./deployments/somnia-testnet.json", deploymentInfo);
        console.log("Deployment info saved to ./deployments/somnia-testnet.json");
    }
}
