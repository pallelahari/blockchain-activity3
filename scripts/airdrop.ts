import "dotenv/config";
import { artifacts } from "hardhat";
import { createWalletClient, createPublicClient, http, parseUnits, getAddress } from "viem";
import { privateKeyToAccount } from "viem/accounts";

const RPC_URL = process.env.RPC_URL!;
const CHAIN_ID = Number(process.env.CHAIN_ID!);
const PRIVATE_KEY = (process.env.PRIVATE_KEY || "").replace(/^0x/, "");
const TOKEN = process.env.TOKEN_ADDRESS as `0x${string}`;

async function main() {
    if (!RPC_URL || !CHAIN_ID || !PRIVATE_KEY || !TOKEN) throw new Error("Missing env");

    const { abi } = await artifacts.readArtifact("CampusCreditV2");

    const chain = { id: CHAIN_ID, name:`localhost`, nativeCurrency:{ name:"ETH",symbol:"ETH",decimals:18 }, rpcUrls:{ default:{ http:[RPC_URL] } } } as const;

    const account = privateKeyToAccount(`0x${PRIVATE_KEY}`);
    const wallet = createWalletClient({ account, chain, transport: http(RPC_URL) });
    const publicClient = createPublicClient({ chain, transport: http(RPC_URL) });

    const recipients = [
        getAddress(account.address),
        // Add more local accounts if desired
    ];
    const amounts = recipients.map(() => parseUnits("10", 18));

    const txBatch = await wallet.writeContract({
        address: TOKEN, abi, functionName: "airdrop", args: [recipients, amounts],
        maxPriorityFeePerGas: 2_000_000_000n, maxFeePerGas: 22_000_000_000n
    });
    const rBatch = await publicClient.waitForTransactionReceipt({ hash: txBatch });
    console.log("Airdrop tx:", txBatch, "gasUsed:", rBatch.gasUsed.toString());
}
main().catch(e => { console.error(e); process.exit(1); });
