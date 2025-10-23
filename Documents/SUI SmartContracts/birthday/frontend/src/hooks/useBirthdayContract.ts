import {
    useSuiClient,
    useSignAndExecuteTransaction,
    useCurrentAccount,
} from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
// import { SuiObjectData } from "@mysten/sui/client";
import { useState } from "react";
import {TESTNET_BIRTHDAY_PACKAGE_ID} from "../contants.ts";

// Assume this is defined in your environment, e.g., in a .env file
const BIRTHDAY_PACKAGE_ID = TESTNET_BIRTHDAY_PACKAGE_ID; // IMPORTANT: Replace with your actual package ID

// --- Custom Hook for Birthday Contract Interactions ---

export function useBirthdayContract() {
    const suiClient = useSuiClient();
    const currentAccount = useCurrentAccount();
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();
    const [isPending, setIsPending] = useState(false);

    /**
     * A helper function to sign, execute, and wait for a transaction to be finalized.
     * @param tx - The transaction block to execute.
     * @param actionName - A descriptive name for the action being performed (for logging).
     * @returns The result of the transaction execution.
     */
    const executeTransaction = (tx: Transaction, actionName: string) => {
        setIsPending(true);
        return new Promise((resolve, reject) => {
            signAndExecute(
                {
                    transaction: tx,
                },
                {
                    onSuccess: (result) => {
                        console.log(`${actionName} executed successfully with digest:`, result.digest);
                        suiClient
                            .waitForTransaction({ digest: result.digest, options: { showEffects: true } })
                            .then((txResult) => {
                                console.log(`${actionName} transaction finalized:`, txResult);
                                setIsPending(false);
                                resolve(txResult);
                            })
                            .catch((err) => {
                                console.error(`${actionName} finalization failed:`, err);
                                setIsPending(false);
                                reject(err);
                            });
                    },
                    onError: (err) => {
                        console.error(`${actionName} execution failed:`, err);
                        setIsPending(false);
                        reject(err);
                    },
                },
            );
        });
    };

    /**
     * Calls the `mint` function to create a BirthdayNFT for the sender.
     * @param name - The name for the NFT.
     * @param birthday - The birthday string (e.g., "MM-DD").
     * @param message - A birthday message.
     */
    const mintBirthdayNft = async (name: string, birthday: string, message: string) => {
        if (!currentAccount) throw new Error("Wallet not connected");

        const tx = new Transaction();

        tx.moveCall({
            target: `${BIRTHDAY_PACKAGE_ID}::birthday_nft::mint`,
            arguments: [
                tx.pure.string(name),
                tx.pure.string(birthday),
                tx.pure.string(message),
            ],
        });

        return executeTransaction(tx, "Mint Birthday NFT");
    };

    /**
     * Calls the `mint_for` function to gift a BirthdayGiftNFT to another address.
     * @param recipient - The Sui address of the recipient.
     * @param senderName - The name of the sender to display on the gift.
     * @param message - A message for the gift.
     * @param year - The year this gift is for.
     */
    const mintGiftFor = async (recipient: string, senderName: string, message: string, year: number) => {
        if (!currentAccount) throw new Error("Wallet not connected");

        const tx = new Transaction();

        tx.moveCall({
            target: `${BIRTHDAY_PACKAGE_ID}::birthday_nft::mint_for`,
            arguments: [
                tx.pure.address(recipient),
                tx.pure.string(senderName),
                tx.pure.string(message),
                tx.pure.u64(year),
            ],
        });

        return executeTransaction(tx, "Mint Gift For");
    };

    /**
     * Calls the `redeem_gft` function to burn a BirthdayGiftNFT or BirthdayNFT.
     * @param type
     * @param giftId - The object ID of the BirthdayGiftNFT or BirthdayNFT to redeem.
     */
    const redeemGift = async (type: string, giftId: string) => {
        if (!currentAccount) throw new Error("Wallet not connected");

        const tx = new Transaction();

        tx.moveCall({
            target: type === "birthdaynft" ? `${BIRTHDAY_PACKAGE_ID}::birthday_nft::redeem_NFT` : `${BIRTHDAY_PACKAGE_ID}::birthday_nft::redeem_gft`,
            arguments: [tx.object(giftId)],
        });

        return executeTransaction(tx, "Redeem Gift");
    };

    /**
     * Calls the `claim_yearly` function to claim a yearly badge for a BirthdayNFT.
     * @param nftId - The object ID of the user's BirthdayNFT.
     * @param currentYear - The current year to claim the badge for.
     */
    const claimYearlyBadge = async (nftId: string, currentYear: number) => {
        if (!currentAccount) throw new Error("Wallet not connected");

        const tx = new Transaction();

        tx.moveCall({
            target: `${BIRTHDAY_PACKAGE_ID}::birthday_claim::claim_yearly`,
            arguments: [tx.object(nftId), tx.pure.u64(currentYear)],
        });

        return executeTransaction(tx, "Claim Yearly Badge");
    };

    /**
     * Calls the `post` function on the birthday_wall module.
     * @param name - The name to display on the post.
     * @param message - The message to post.
     * @param year - The associated year for the post.
     */
    const postToWall = async (name: string, message: string, year: number) => {
        if (!currentAccount) throw new Error("Wallet not connected");

        const tx = new Transaction();

        tx.moveCall({
            target: `${BIRTHDAY_PACKAGE_ID}::birthday_wall::post`,
            arguments: [
                tx.pure.string(name),
                tx.pure.string(message),
                tx.pure.u64(year),
            ],
        });

        return executeTransaction(tx, "Post to Wall");
    };


    return {
        isPending,
        mintBirthdayNft,
        mintGiftFor,
        redeemGift,
        claimYearlyBadge,
        postToWall,
    };
}
