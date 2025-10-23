import { Button, Flex, Heading, Text, Card } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";
import { ConnectButton } from "@mysten/dapp-kit";
import {WalletStatus} from "../components/WalletStatus.tsx";

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <Flex direction="column" minHeight="100vh" style={{ background: "radial-gradient(circle at top left, #0f172a, #1e293b 40%, #0f172a)", color: "white" }}>
            {/* Header */}
            <Flex justify="between" align="center" px="8" py="5" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <Heading size="5" style={{ color: "#38bdf8" }}>🎉 Birthday DApp</Heading>
                <ConnectButton />
            </Flex>

            {/* Hero Section */}
            <Flex direction="column" align="center" justify="center" px="6" style={{ padding: "4rem 1rem" }}>
                <Heading size="9" mb="4" style={{ fontWeight: 800, background: "linear-gradient(90deg, #38bdf8, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Celebrate Birthdays on Sui</Heading>

                <Text size="4" mb="6" style={{ maxWidth: "700px", color: "#e2e8f0" }}>
                    Mint futuristic dynamic birthday NFTs, send gifts, and share wishes on the global birthday wall — powered by the Sui blockchain.
                </Text>
                <WalletStatus />
                <Flex gap="4" mt={"8"} wrap="wrap" justify="center">
                    <Button size="4" onClick={() => navigate("/pages/MintBirthday")} style={{ background: "#38bdf8", color: "black" }}>
                        🎂 Mint Your NFT
                    </Button>
                    <Button size="4" variant="soft" onClick={() => navigate("/pages/celebrate")} style={{ background: "#818cf8", color: "white" }}>
                        🎁 Celebrate a Friend
                    </Button>
                    <Button size="4" variant="outline" onClick={() => navigate("/pages/BirthdayWall")} style={{ borderColor: "#38bdf8", color: "#38bdf8" }}>
                        🧱 View Birthday Wall
                    </Button>
                </Flex>
            </Flex>

            {/* Features Section */}
            <Flex direction="column" px="6" py="12" style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
                <Heading size="6" align="center" mb="10" style={{ color: "#38bdf8" }}>✨ Features</Heading>
                <Flex justify="center" gap="8" wrap="wrap">
                    <Card style={{ width: "260px", padding: "20px", background: "rgba(30, 41, 59, 0.8)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
                        <Heading size="4" mb="2" style={{ color: "#38bdf8" }}>Mint NFTs</Heading>
                        <Text size="2" color="gray">Create unique dynamic NFTs to celebrate your special day.</Text>
                    </Card>
                    <Card style={{ width: "260px", padding: "20px", background: "rgba(30, 41, 59, 0.8)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
                        <Heading size="4" mb="2" style={{ color: "#818cf8" }}>Send Gifts</Heading>
                        <Text size="2" color="gray">Surprise your friends with NFT gifts and personal wishes.</Text>
                    </Card>
                    <Card style={{ width: "260px", padding: "20px", background: "rgba(30, 41, 59, 0.8)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
                        <Heading size="4" mb="2" style={{ color: "#a78bfa" }}>Global Wall</Heading>
                        <Text size="2" color="gray">Post and share birthday messages on the immutable wall.</Text>
                    </Card>
                </Flex>
            </Flex>

            {/* Footer */}
            <Flex justify="center" py="6" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}>
                <Text size="2">© {new Date().getFullYear()} Birthday DApp — Built on Sui</Text>
            </Flex>
        </Flex>
    );
}
