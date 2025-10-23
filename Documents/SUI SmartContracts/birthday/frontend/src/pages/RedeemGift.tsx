import { Box, Button, Heading, TextField, Flex } from "@radix-ui/themes";
import { useBirthdayContract } from "../hooks/useBirthdayContract.ts";
import { useState } from "react";

export default function RedeemGift() {
    const { redeemGift, isPending } = useBirthdayContract();
    const [giftId, setGiftId] = useState("");
    const [type, setType] = useState("");

    const handleRedeem = async () => {
        if (!giftId) {
            alert("Enter a gift object ID to redeem.");
            return;
        }
        try {
            const result = await redeemGift(type.toLowerCase(), giftId);
            console.log("Gift redeemed!", result);
            alert("🎉 Your gift has been redeemed into liquid SUI!");
            setGiftId("");
        } catch (err) {
            console.error("Failed to redeem gift:", err);
            alert("Error redeeming your gift.");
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
                boxShadow: "0 0 20px rgba(0,242,254,0.4)",
            }}
        >
            <Flex direction="column" gap="3" align="center">
                <Heading size="4" mb="3" style={{ color: "#00f2fe" }}>
                    🎁 Redeem Your Gift
                </Heading>
                <TextField.Root
                    placeholder="Gift Object ID"
                    value={giftId}
                    onChange={(e) => setGiftId(e.target.value)}
                />
                <TextField.Root
                    placeholder="(e.g birthdaynft or giftnft)"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                />
                <Button
                    mt="3"
                    onClick={handleRedeem}
                    disabled={isPending}
                    style={{
                        background: "linear-gradient(90deg, #43e97b, #38f9d7)",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "12px",
                        boxShadow: "0 0 12px rgba(67,233,123,0.7)",
                        width: "100%",
                    }}
                >
                    {isPending ? "Redeeming..." : "💎 Redeem Gift"}
                </Button>
            </Flex>
        </Box>
    );
}
