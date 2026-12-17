import * as z from "zod";
import { RequestMetadataSchema } from "@cryptoapis-io/mcp-shared";
import { EvmFeesAction, EvmBlockchain, EvmNetwork } from "./base-schema.js";

export const EvmFeesToolSchema = z
    .object({
        action: EvmFeesAction.describe("Action to perform"),
        blockchain: EvmBlockchain.describe("Blockchain protocol"),
        network: EvmNetwork.describe("Network name"),
        fromAddress: z.string().min(1).optional().describe("Sender address (required for gas estimation actions)"),
        toAddress: z.string().min(1).optional().describe("Recipient address (required for native coin and token transfer gas estimation)"),
        value: z.string().optional().describe("Amount in whole native coins, not wei, e.g. \"0.001\" for 0.001 ETH (required for estimate-native-coin-transfer-gas; optional for estimate-contract-interaction-gas)"),
        contractAddress: z.string().optional().describe("Token contract address (required for estimate-token-transfer-gas and estimate-contract-interaction-gas)"),
        contractType: z.string().optional().describe("Token standard: ERC-20 or ERC-721 (estimate-token-transfer-gas only; defaults to ERC-20)"),
        amount: z.string().optional().describe("Token amount in the token's smallest unit (base units), e.g. \"1000000\" for 1 token with 6 decimals; on tron it is read as whole tokens with 6 decimals (required for estimate-token-transfer-gas)"),
        data: z.string().optional().describe("Hex-encoded calldata (required for estimate-contract-interaction-gas)"),
    })
    .merge(RequestMetadataSchema);

export type EvmFeesToolInput = z.infer<typeof EvmFeesToolSchema>;
