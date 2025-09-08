# Somnia Testnet Deployment Guide

## Network Information
- **Network Name**: Somnia Testnet (Shannon)
- **RPC URL**: `https://dream-rpc.somnia.network`
- **Chain ID**: 2025
- **Block Explorer**: https://shannon-explorer.somnia.network/
- **Faucet**: https://testnet.somnia.network/

## Prerequisites

1. **Get Test Tokens (STT)**:
   - Visit the [Somnia Faucet](https://testnet.somnia.network/)
   - Connect your wallet and request test tokens
   - You'll need STT tokens for gas fees

2. **Set up Environment Variables**:
   Create a `.env` file in the contracts directory:
   ```bash
   PRIVATE_KEY=your_private_key_here
   SOMNIA_RPC_URL=https://dream-rpc.somnia.network
   ```

## Deployment Commands

### 1. Compile Contracts
```bash
forge build
```

### 2. Deploy to Somnia Testnet
```bash
# Using the custom Somnia deployment script
forge script script/SomniaDeploy.s.sol --rpc-url somnia-testnet --broadcast --verify

# Or using individual contract deployment
forge create --rpc-url somnia-testnet --private-key $PRIVATE_KEY src/PaymentProcessor.sol:PaymentProcessor --constructor-args <userRegistry> <walletFactory>
```

### 3. Verify Contracts (Optional)
```bash
forge verify-contract --rpc-url somnia-testnet --etherscan-api-key $SOMNIA_ETHERSCAN_API_KEY <CONTRACT_ADDRESS> <CONTRACT_NAME>
```

## Network Configuration

The `foundry.toml` file has been configured with:
- Somnia testnet RPC endpoint
- Etherscan configuration for contract verification
- Optimized compiler settings for gas efficiency

## Deployment Output

After successful deployment, you'll find:
- Contract addresses in the terminal output
- Deployment details saved to `./deployments/somnia-testnet.json`
- Transaction hashes for verification

## Troubleshooting

1. **Insufficient Gas**: Ensure you have enough STT tokens
2. **RPC Issues**: Check if the RPC endpoint is accessible
3. **Verification Fails**: Wait a few minutes after deployment before verifying

## Useful Links
- [Somnia Documentation](https://docs.somnia.network/)
- [Somnia Testnet Explorer](https://shannon-explorer.somnia.network/)
- [Somnia Faucet](https://testnet.somnia.network/)
