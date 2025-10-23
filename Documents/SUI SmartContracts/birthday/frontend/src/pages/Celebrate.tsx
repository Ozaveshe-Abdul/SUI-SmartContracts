import {
    Box,
    Button,
    Container,
    Flex,
    Heading,
    TextField,
} from "@radix-ui/themes";
import {ConnectButton, useCurrentAccount} from "@mysten/dapp-kit";
import { useState } from "react";
import { useBirthdayContract } from "../hooks/useBirthdayContract.ts";
import { PostToWall } from "./PostToWall.tsx";
import { motion } from "framer-motion";

export default function Celebrate() {
    const { mintGiftFor, isPending } = useBirthdayContract();
    const account = useCurrentAccount()

    // State for the "Celebrate a Friend" (Gift) form
    const [recipient, setRecipient] = useState("");
    const [senderName, setSenderName] = useState("");
    const [giftMessage, setGiftMessage] = useState("");
    const [year, setYear] = useState(new Date().getFullYear());

    const handleCelebrateFriend = async () => {
        if (!recipient || !senderName || !giftMessage) {
            alert("Please fill in all fields to celebrate a friend.");
            return;
        }
        try {
            const result = await mintGiftFor(
                recipient,
                senderName,
                giftMessage,
                year
            );
            console.log("Gift Minted!", result);
            alert("You've successfully sent a birthday gift!");
            setRecipient("");
            setSenderName("");
            setGiftMessage("");
        } catch (error) {
            console.error("Failed to mint gift:", error);
            alert("There was an error sending the gift. Please try again.");
        }
    };

    return (
        <Box style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
            {/* Futuristic Animated Background */}
            <motion.div
                animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
                style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: -1,
                    background:
                        "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.4), transparent 60%), radial-gradient(circle at 80% 80%, rgba(236,72,153,0.4), transparent 60%), radial-gradient(circle at 50% 50%, rgba(56,189,248,0.3), transparent 70%)",
                    backgroundSize: "200% 200%",
                    filter: "blur(40px)",
                }}
            />

            {/* Header */}
            <Flex
                px="4"
                py="3"
                justify="between"
                align="center"
                style={{
                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <Heading
                    size="5"
                    mb="4"
                    style={{
                        background: "linear-gradient(90deg, #14f195, #00d4ff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        textAlign: "center",
                    }}
                >
                    🎉 Celebrate Friends & Family
                </Heading>
                <ConnectButton />
            </Flex>

            {account ? (<Container size="3" mt="6">
                <Flex direction="column" align="center" gap="6">
                    {/* Celebrate Form */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        style={{
                            width: "100%",
                            maxWidth: "520px",
                            padding: "2rem",
                            borderRadius: "16px",
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            backdropFilter: "blur(14px)",
                            boxShadow: "0 0 20px rgba(99,102,241,0.3)",
                        }}
                    >
                        <Box
                            style={{
                                border: "1px solid rgba(0, 255, 255, 0.3)",
                                borderRadius: "16px",
                                padding: "24px",
                                background: "rgba(15, 23, 42, 0.7)",
                                backdropFilter: "blur(10px)",
                                boxShadow:
                                    "0 0 20px rgba(0, 255, 255, 0.2), inset 0 0 15px rgba(20, 241, 149, 0.08)",
                            }}
                        >
                            <Heading
                                size="5"
                                mb="4"
                                style={{
                                    background: "linear-gradient(90deg, #14f195, #00d4ff)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    textAlign: "center",
                                }}
                            >
                                🎁 Send a Birthday Gift 🎁
                            </Heading>

                            <Flex direction="column" gap="4">
                                <TextField.Root
                                    placeholder="Friend's Sui Address"
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                                />

                                <TextField.Root
                                    placeholder="Your Name"
                                    value={senderName}
                                    onChange={(e) => setSenderName(e.target.value)}
                                    style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                                />

                                <TextField.Root
                                    placeholder="Gift Message"
                                    value={giftMessage}
                                    onChange={(e) => setGiftMessage(e.target.value)}
                                    style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                                />

                                <TextField.Root
                                    type="number"
                                    placeholder="Year"
                                    value={String(year)}
                                    onChange={(e) => setYear(Number(e.target.value))}
                                    style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                                />

                                <Button
                                    mt="3"
                                    onClick={handleCelebrateFriend}
                                    disabled={isPending}
                                    style={{
                                        background:
                                            "linear-gradient(90deg, rgba(20, 241, 149, 0.9), rgba(0, 212, 255, 0.9))",
                                        color: "white",
                                        fontWeight: "bold",
                                        boxShadow: "0 0 10px rgba(20, 241, 149, 0.5)",
                                    }}
                                >
                                    {isPending ? "🚀 Sending..." : "🎉 Send Gift"}
                                </Button>
                            </Flex>
                        </Box>
                </motion.div>

                    {/* Divider */}
                    <hr
                        style={{
                            width: "100%",
                            border: "1px solid rgba(255,255,255,0.1)",
                        }}
                    />

                    {/* Wall Posts */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        style={{
                            width: "100%",
                            maxWidth: "720px",
                            padding: "2rem",
                            borderRadius: "16px",
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            backdropFilter: "blur(14px)",
                            boxShadow: "0 0 15px rgba(236,72,153,0.25)",
                        }}
                    >
                        <Heading
                            size="4"
                            mb="3"
                            style={{ textAlign: "center", color: "white" }}
                        >
                            Global Birthday Wall
                        </Heading>
                        <PostToWall />
                    </motion.div>
                </Flex>
            </Container> ) : (
            <Flex justify="center" align="center" style={{ height: "70vh" }}>
                <Heading size="5" style={{ color: "#fff" }}>
                    🔗 Please connect your wallet to mint a Birthday NFT.
                </Heading>
            </Flex>
            )}
        </Box>
    );
}
