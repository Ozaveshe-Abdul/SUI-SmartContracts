import { getFullnodeUrl } from "@mysten/sui/client";
import {
    DEVNET_COUNTER_PACKAGE_ID,
    TESTNET_BIRTHDAY_PACKAGE_ID,
    MAINNET_COUNTER_PACKAGE_ID,
} from "./contants.ts";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
    createNetworkConfig({
        devnet: {
            url: getFullnodeUrl("devnet"),
            variables: {
                counterPackageId: DEVNET_COUNTER_PACKAGE_ID,
            },
        },
        testnet: {
            url: getFullnodeUrl("testnet"),
            variables: {
                counterPackageId: TESTNET_BIRTHDAY_PACKAGE_ID,
            },
        },
        mainnet: {
            url: getFullnodeUrl("mainnet"),
            variables: {
                counterPackageId: MAINNET_COUNTER_PACKAGE_ID,
            },
        },
    });

export { useNetworkVariable, useNetworkVariables, networkConfig };

/*
import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };
*/
