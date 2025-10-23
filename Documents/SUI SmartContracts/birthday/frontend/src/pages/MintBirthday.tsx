import { Box, Button, Flex, Heading, TextField, Separator } from "@radix-ui/themes";
import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { useState } from "react";
import { useBirthdayContract } from "../hooks/useBirthdayContract.ts";
import { OwnedObjects } from "../components/OwnedObjects.tsx";
import RedeemGift from "./RedeemGift.tsx";
import ClaimYearlyBadge from "./ClaimYearly.tsx";
import BirthdayNftCard from "../components/BirthdayNftCard.tsx";
import {useBirthdayNft} from "../hooks/useBirthdayNft.ts";

export default function MintBirthday() {
    const account = useCurrentAccount();
    const { mintBirthdayNft, isPending } = useBirthdayContract();
    const { nft, isLoading } = useBirthdayNft();

    const [name, setName] = useState("");
    const [birthday, setBirthday] = useState("");
    const [message, setMessage] = useState("");
    // const [mintedNft, setMintedNft] = useState<any>(null);

    const handleMintNft = async () => {
        if (!name || !birthday || !message) {
            alert("Please fill in all fields to mint your NFT.");
            return;
        }
        try {
            const result = await mintBirthdayNft(name, birthday, message);
            console.log("NFT Minted!", result);
            // setMintedNft({
            //     name,
            //     birthday,
            //     message,
            //     year: new Date().getFullYear(),
            // });

            alert("🎉 Your Birthday NFT has been minted!");
            setName("");
            setBirthday("");
            setMessage("");
        } catch (error) {
            console.error("Failed to mint NFT:", error);
            alert("There was an error minting your NFT. Please try again.");
        }
    };

    return (
        <Box
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
                color: "white",
                padding: "0",
            }}
        >
            {/* Top Nav */}
            <Flex
                px="6"
                py="4"
                justify="between"
                align="center"
                style={{
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)",
                }}
            >
                <Heading size="6" style={{ color: "#4facfe" }}>
                    🎂 Birthday NFT
                </Heading>
                <ConnectButton />
            </Flex>

            {/* Main Content */}
            {account ? (
                <Flex direction="column" gap="6" align="center" py="8" px="4">
                    {/* Birthday NFT Card */}
                    {!isLoading && nft && (
                        <>
                            <Heading size="4" style={{ color: "#fff" }}>
                                🎉 Your Birthday NFT
                            </Heading>
                            <BirthdayNftCard nft={nft} />
                        </>
                    )}

                    <Separator size="4" style={{ width: "80%", background: "rgba(255,255,255,0.2)" }} />
                    {/* Mint Card */}
                    <Box
                        style={{
                            width: "100%",
                            maxWidth: "500px",
                            background: "rgba(255,255,255,0.05)",
                            borderRadius: "16px",
                            padding: "24px",
                            backdropFilter: "blur(12px)",
                            boxShadow: "0 0 20px rgba(79,172,254,0.4)",
                        }}
                    >
                        <Heading size="4" mb="4" style={{ textAlign: "center", color: "#00f2fe" }}>
                            Mint Your Birthday NFT
                        </Heading>
                        <Flex direction="column" gap="3">
                            <TextField.Root
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <TextField.Root
                                placeholder="Your Birthday (e.g., Oct 26)"
                                value={birthday}
                                onChange={(e) => setBirthday(e.target.value)}
                            />
                            <TextField.Root
                                placeholder="A short birthday message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                            <Button
                                mt="3"
                                onClick={handleMintNft}
                                disabled={isPending}
                                style={{
                                    background: "linear-gradient(90deg, #4facfe, #00f2fe)",
                                    color: "white",
                                    fontWeight: "bold",
                                    borderRadius: "12px",
                                    boxShadow: "0 0 12px rgba(79,172,254,0.7)",
                                }}
                            >
                                {isPending ? "Minting..." : "🚀 Mint NFT"}
                            </Button>
                        </Flex>
                    </Box>

                    <Separator size="4" style={{ width: "80%", background: "rgba(255,255,255,0.2)" }} />

                    {/* Redeem Gift */}
                    <RedeemGift />

                    <Separator size="4" style={{ width: "80%", background: "rgba(255,255,255,0.2)" }} />

                    {/* Claim Badge */}
                    <ClaimYearlyBadge />

                    {/* Owned Objects */}
                    <OwnedObjects />
                </Flex>
            ) : (
                <Flex justify="center" align="center" style={{ height: "70vh" }}>
                    <Heading size="5" style={{ color: "#fff" }}>
                        🔗 Please connect your wallet to mint a Birthday NFT.
                    </Heading>
                </Flex>
            )}
        </Box>
    );
}
