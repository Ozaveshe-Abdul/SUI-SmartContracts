import { Box, Button, Flex, Heading, TextField } from "@radix-ui/themes";
import { useBirthdayContract } from "../hooks/useBirthdayContract.ts";
import { useState } from "react";

export default function ClaimYearlyBadge() {
    const { claimYearlyBadge, isPending } = useBirthdayContract();
    const [year, setYear] = useState(new Date().getFullYear());
    const [badgeId, setBadgeId] = useState("");

    const handleClaim = async () => {
        try {
            await claimYearlyBadge(badgeId, year);
            alert(`🎖️ You’ve claimed your ${year} birthday badge!`);
        } catch (err) {
            alert("Error claiming your badge.");
            console.error("Failed to claim badge:", err);
        }
    };

    return (
        <Box
            style={{
                width: "100%",
                maxWidth: "500px",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "16px",
                padding: "24px",
                backdropFilter: "blur(12px)",
                boxShadow: "0 0 20px rgba(255,99,247,0.4)",
            }}
        >
            <Flex direction="column" gap="3" align="center">
                <Heading size="4" mb="3" style={{ color: "#ff63f7" }}>
                    🎖️ Claim Your Yearly Badge
                </Heading>
                <TextField.Root
                    placeholder="Badge Object ID"
                    value={badgeId}
                    onChange={(e) => setBadgeId(e.target.value)}
                />
                <TextField.Root
                    type="number"
                    placeholder="Year"
                    value={String(year)}
                    onChange={(e) => setYear(Number(e.target.value))}
                />
                <Button
                    mt="3"
                    onClick={handleClaim}
                    disabled={isPending}
                    style={{
                        background: "linear-gradient(90deg, #ff63f7, #ffa5ff)",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "12px",
                        boxShadow: "0 0 12px rgba(255,99,247,0.7)",
                        width: "100%",
                    }}
                >
                    {isPending ? "Claiming..." : "✨ Claim Badge"}
                </Button>
            </Flex>
        </Box>
    );
}
