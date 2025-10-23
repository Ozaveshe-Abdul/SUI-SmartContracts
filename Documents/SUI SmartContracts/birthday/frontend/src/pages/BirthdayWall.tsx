import { Box, Text, Flex, Heading, Avatar } from "@radix-ui/themes";
import { useSuiClient } from "@mysten/dapp-kit";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BirthdayWallPost() {
    const client = useSuiClient();
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchWallPosts() {
            try {
                setLoading(true);
                const events = await client.queryEvents({
                    query: {
                        MoveEventType:
                            "0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5::birthday_wall::BirthdayWallPost",
                    },
                    order: "descending",
                    limit: 30,
                });

                const parsedPosts = events.data.map((e) => ({
                    sender: e.parsedJson.sender,
                    name: e.parsedJson.name,
                    message: e.parsedJson.message,
                    year: e.parsedJson.year,
                    id: e.id.txDigest + e.id.eventSeq,
                    timestamp: e.timestampMs,
                }));

                setPosts(parsedPosts);
            } catch (err) {
                console.error("Failed to fetch wall posts:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchWallPosts();
    }, [client]);

    return (
        <Box
            style={{
                minHeight: "100vh",
                width: "100%",
                background: "radial-gradient(circle at top, #0f172a, #020617)",
                padding: "40px 20px",
            }}
        >
            {/* Header */}
            <Heading
                size="7"
                align="center"
                style={{
                    background: "linear-gradient(90deg, #14f195, #00d4ff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    marginBottom: "40px",
                    fontWeight: 700,
                }}
            >
                🎉 Global Birthday Wall 🎉
            </Heading>

            {loading ? (
                <Text align="center" style={{ color: "#80dfff" }}>
                    Loading Birthday Wall...
                </Text>
            ) : posts.length === 0 ? (
                <Text align="center" style={{ color: "#94a3b8" }}>
                    No posts yet. Be the first to mint or post!
                </Text>
            ) : (
                <Flex
                    wrap="wrap"
                    gap="20px"
                    justify="center"
                    style={{ maxWidth: "1200px", margin: "0 auto" }}
                >
                    {posts.map((post) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            style={{ flex: "1 1 300px", maxWidth: "360px" }}
                        >
                            <Box
                                style={{
                                    border: "1px solid rgba(0, 255, 255, 0.3)",
                                    borderRadius: "16px",
                                    padding: "20px",
                                    background: "rgba(15, 23, 42, 0.65)",
                                    backdropFilter: "blur(12px)",
                                    boxShadow:
                                        "0 0 15px rgba(0, 255, 255, 0.15), inset 0 0 20px rgba(20, 241, 149, 0.05)",
                                    height: "100%",
                                }}
                            >
                                <Flex gap="3" align="center" mb="2">
                                    <Avatar
                                        fallback={post.name[0]}
                                        size="4"
                                        style={{
                                            border: "2px solid #14f195",
                                            background: "#022c22",
                                        }}
                                    />
                                    <Heading
                                        size="3"
                                        style={{
                                            color: "#e0f2fe",
                                            fontWeight: 600,
                                            letterSpacing: "0.5px",
                                        }}
                                    >
                                        {post.name}{" "}
                                        <Text style={{ color: "#38bdf8" }}>({post.year})</Text>
                                    </Heading>
                                </Flex>
                                <Text size="2" style={{ marginBottom: "8px", color: "#f1f5f9" }}>
                                    {post.message}
                                </Text>
                                <Text size="1" style={{ color: "#94a3b8" }}>
                                    from {post.sender.slice(0, 8)}... •{" "}
                                    {new Date(Number(post.timestamp)).toLocaleString()}
                                </Text>
                            </Box>
                        </motion.div>
                    ))}
                </Flex>
            )}
        </Box>
    );
}
