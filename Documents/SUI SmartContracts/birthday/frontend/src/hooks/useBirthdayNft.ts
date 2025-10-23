// useBirthdayNft.ts
import { useSuiClientQuery } from "@mysten/dapp-kit";
import { useCurrentAccount } from "@mysten/dapp-kit";
import {BirthdayNft} from "../types/types.ts";
import {TESTNET_BIRTHDAY_PACKAGE_ID} from "../contants.ts";
// import { BirthdayNft } from "./types";

const PACKAGE_ID = TESTNET_BIRTHDAY_PACKAGE_ID; // replace with your published package id
const MODULE = "birthday_nft"; // replace with your module name
const STRUCT = "BirthdayNft";

export function useBirthdayNft() {
    const account = useCurrentAccount();

    const query = useSuiClientQuery(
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
    );/*useSuiClientQuery("getOwnedObjects", {
        owner: account?.address || "",
        options: {
            showContent: true,
        },
    });*/

    let nft: BirthdayNft | null = null;

    if (query.data?.data) {
        for (const obj of query.data.data) {
            const content = obj.data?.content as any;
            if (content?.dataType === "moveObject" &&
                content?.type.includes(`${PACKAGE_ID}::${MODULE}::${STRUCT}`)) {
                nft = {
                    name: content.fields.name,
                    birthday: content.fields.birthday,
                    message: content.fields.message,
                    year: Number(content.fields.year),
                };
                break; // assuming only one birthday NFT
            }
        }
    }

    return { nft, ...query };
}
