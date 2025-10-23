import { CreateCounter } from "./CreateCounter.tsx";
import {Flex, Heading} from "@radix-ui/themes";
import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import {useState} from "react";
import {isValidSuiObjectId} from "@mysten/sui/utils";


export default function Home() {
    const currentAccount = useCurrentAccount();
    const [counterId, setCounter] = useState(() => {
        const hash = "0xeacec89f668ea58a3ba8a525878a7a2c83126c74fc213a442acec2c6c8acf69b"/*window.location.hash.slice(1)*/;
        // 0xd12d537d1142f340cedac5d955572210257abbd43fccbbdc6467daf72b029475
        // const hash = ""
        return isValidSuiObjectId(hash) ? hash : null;
    });
    return (
        <div className="p-4">
            <Flex gap="4" align="center">
            <p>Welcome to my Sui dApp!</p>
            </Flex>
            {currentAccount ? (
                 <CreateCounter
                        onCreated={(id) => {
                            window.location.hash = id;
                            setCounter(id);
                        }}
                    />
                ) : (
                <Heading>Please connect your wallet</Heading>
            )}
            {/*<CreateCounter onCreated={ id => {}}/>*/}
        </div>
    );
}
