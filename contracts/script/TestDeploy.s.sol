// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";

contract TestContract {
    string public message;
    
    constructor() {
        message = "Hello Somnia!";
    }
    
    function getMessage() public view returns (string memory) {
        return message;
    }
}

contract TestDeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        // Deploy a very simple test contract
        console.log("Deploying TestContract...");
        TestContract testContract = new TestContract();
        console.log("TestContract deployed at:", address(testContract));
        console.log("Message:", testContract.getMessage());
        
        vm.stopBroadcast();
    }
}
