import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";
import { Flex, Heading, Text, Avatar, Button } from "@radix-ui/themes";
import { useState } from "react";
import { motion } from "framer-motion";

export function OwnedObjects() {
  const account = useCurrentAccount();
  const { data, isPending, error } = useSuiClientQuery(
      "getOwnedObjects",
      {
        owner: account?.address as string,
        options: {
          showType: true,
          showDisplay: true,
          showContent: true,
        },
      },
      {
        enabled: !!account,
      }
  );

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  if (!account) {
    return <Text>Please connect your wallet to see owned objects.</Text>;
  }

  if (error) {
    return <Flex>Error: {error.message}</Flex>;
  }

  if (isPending || !data) {
    return <Flex>Loading...</Flex>;
  }

  // Group objects by type
  const groupedByType: Record<string, any[]> = {};
  for (const obj of data.data) {
    const type = obj.data?.type || "Unknown Type";
    if (!groupedByType[type]) {
      groupedByType[type] = [];
    }
    groupedByType[type].push(obj);
  }

  return (
      <Flex direction="column" my="4" gap="6">
        {Object.keys(groupedByType).length === 0 ? (
            <Text>No objects owned by the connected wallet</Text>
        ) : (
            <>
              <Heading
                  size="6"
                  align="center"
                  style={{
                    background: "linear-gradient(90deg, #00f2fe, #4facfe)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    marginBottom: "12px",
                  }}
              >
                🌌 Your Owned Objects
              </Heading>

              {Object.entries(groupedByType).map(([type, objs]) => (
                  <Flex key={type} direction="column" gap="3">
                    <Heading
                        size="4"
                        style={{
                          borderBottom: "1px solid rgba(0,242,254,0.3)",
                          paddingBottom: "6px",
                          color: "#00f2fe",
                          textShadow: "0 0 6px rgba(0,242,254,0.6)",
                        }}
                    >
                      {type.length > 60 ? type.slice(66) : type}
                    </Heading>

                    <Flex wrap="wrap" gap="20px">
                      {objs.map((object, index) => {
                        const display = object.data?.display?.data;
                        const title =
                            display?.name ||
                            `Object ${object.data?.objectId.slice(0, 6)}...`;
                        const description =
                            display?.description || "No description available";
                        const imageUrl = display?.image_url;
                        const id = object.data?.objectId;

                        return (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                whileHover={{
                                  scale: 1.05,
                                  boxShadow: "0 0 20px rgba(0,242,254,0.8)",
                                }}
                                style={{
                                  width: "230px",
                                  padding: "18px",
                                  borderRadius: "16px",
                                  background: "rgba(255,255,255,0.05)",
                                  backdropFilter: "blur(10px)",
                                  boxShadow: "0 0 15px rgba(0,242,254,0.3)",
                                  cursor: "pointer",
                                }}
                            >
                              <Flex direction="column" align="center" gap="2">
                                {imageUrl ? (
                                    <motion.img
                                        src={imageUrl}
                                        alt={title}
                                        whileHover={{ scale: 1.08 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        style={{
                                          width: "100%",
                                          borderRadius: "10px",
                                          boxShadow: "0 0 12px rgba(0,242,254,0.4)",
                                        }}
                                    />
                                ) : (
                                    <Avatar fallback={title[0]} size="6" />
                                )}

                                <Heading
                                    size="3"
                                    style={{
                                      marginTop: "8px",
                                      textAlign: "center",
                                      color: "white",
                                    }}
                                >
                                  {title}
                                </Heading>
                                <Text
                                    size="2"
                                    color="gray"
                                    style={{ textAlign: "center" }}
                                >
                                  {description}
                                </Text>

                                <Flex
                                    direction="row"
                                    gap="2"
                                    align="center"
                                    mt="2"
                                    style={{
                                      marginTop: "10px",
                                      justifyContent: "center",
                                      width: "100%",
                                    }}
                                >
                                  <Text
                                      size="1"
                                      color="gray"
                                      style={{
                                        wordBreak: "break-all",
                                        maxWidth: "140px",
                                      }}
                                  >
                                    ID: {id}
                                  </Text>
                                  <motion.div whileTap={{ scale: 0.9 }}>
                                    <Button
                                        size="1"
                                        onClick={() => handleCopy(id)}
                                        style={{
                                          background:
                                              "linear-gradient(90deg, #00f2fe, #4facfe)",
                                          color: "white",
                                          fontWeight: "bold",
                                          borderRadius: "8px",
                                          boxShadow: "0 0 8px rgba(0,242,254,0.6)",
                                        }}
                                    >
                                      {copiedId === id ? "✅ Copied" : "📋 Copy"}
                                    </Button>
                                  </motion.div>
                                </Flex>
                              </Flex>
                            </motion.div>
                        );
                      })}
                    </Flex>
                  </Flex>
              ))}
            </>
        )}
      </Flex>
  );
}
