import { useCurrentAccount } from "@mysten/dapp-kit";
import { Flex, Heading, Text, Box } from "@radix-ui/themes";
// import { OwnedObjects } from "./OwnedObjects";
import { motion } from "framer-motion";

export function WalletStatus() {
  const account = useCurrentAccount();

  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ width: "100%", maxWidth: "700px", margin: "0 auto" }}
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
            🔐 Wallet Status
          </Heading>

          {account ? (
              <Flex
                  direction="column"
                  gap="3"
                  style={{ color: "white", textAlign: "center" }}
              >
                <Text style={{ color: "#14f195", fontWeight: "bold" }}>
                  ✅ Wallet Connected
                </Text>
                <Text
                    style={{
                      fontFamily: "monospace",
                      fontSize: "14px",
                      background: "rgba(2, 6, 23, 0.6)",
                      padding: "6px 12px",
                      borderRadius: "8px",
                      wordBreak: "break-all",
                    }}
                >
                  {account.address}
                </Text>
              </Flex>
          ) : (
              <Text style={{ color: "rgba(255,255,255,0.7)", textAlign: "center" }}>
                ❌ Wallet not connected
              </Text>
          )}

          <hr
              style={{
                width: "100%",
                border: "1px solid rgba(0,255,255,0.2)",
                margin: "20px 0",
              }}
          />

          {/*<OwnedObjects />*/}
        </Box>
      </motion.div>
  );
}
