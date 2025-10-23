import { useState } from "react";
import { Box, Button, Flex, Heading, TextField } from "@radix-ui/themes";
import { useBirthdayContract } from "../hooks/useBirthdayContract.ts";
import { motion } from "framer-motion";

export function PostToWall() {
    const { postToWall, isPending } = useBirthdayContract();
    const [name, setName] = useState("");
    const [wallMessage, setWallMessage] = useState("");
    const [year, setYear] = useState(new Date().getFullYear());

    const handlePost = async () => {
        if (!name || !wallMessage) {
            alert("Please enter your name and a message before posting.");
            return;
        }
        try {
            const result = await postToWall(name, wallMessage, year);
            console.log("Message posted!", result);
            alert("Your message has been posted on the birthday wall!");
            setWallMessage("");
            setName("");
        } catch (err) {
            console.error("Failed to post:", err);
            alert("Error posting to the wall.");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ width: "100%", maxWidth: "600px", margin: "0 auto" }}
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
                    ✨ Post on the Birthday Wall ✨
                </Heading>

                <Flex direction="column" gap="4">
                    <TextField.Root
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                    />

                    <TextField.Root
                        type="number"
                        placeholder="Year"
                        value={String(year)}
                        onChange={(e) => setYear(Number(e.target.value))}
                        style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                    />

                    <TextField.Root
                        placeholder="Write a birthday message..."
                        value={wallMessage}
                        onChange={(e) => setWallMessage(e.target.value)}
                        style={{ background: "rgba(2, 6, 23, 0.6)", color: "white" }}
                    />

                    <Button
                        mt="3"
                        onClick={handlePost}
                        disabled={isPending}
                        style={{
                            background:
                                "linear-gradient(90deg, rgba(20, 241, 149, 0.9), rgba(0, 212, 255, 0.9))",
                            color: "white",
                            fontWeight: "bold",
                            boxShadow: "0 0 10px rgba(20, 241, 149, 0.5)",
                        }}
                    >
                        {isPending ? "🚀 Posting..." : "🎉 Post Message"}
                    </Button>
                </Flex>
            </Box>
        </motion.div>
    );
}
