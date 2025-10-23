import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { isValidSuiObjectId } from "@mysten/sui/utils";
import { Box, Container, Flex, Heading } from "@radix-ui/themes";
import { useState } from "react";
import { Counter } from "./pages/Counter.tsx";
import {Link, Route, Routes} from "react-router-dom";
import Home from "./pages/Home.tsx";
import Profile from "./pages/Profile.tsx";

function App() {
    const currentAccount = useCurrentAccount();
    const [counterId, setCounter] = useState(() => {
        const hash = "0xeacec89f668ea58a3ba8a525878a7a2c83126c74fc213a442acec2c6c8acf69b"/*window.location.hash.slice(1)*/;
        // 0xd12d537d1142f340cedac5d955572210257abbd43fccbbdc6467daf72b029475
        // const hash = ""
        return isValidSuiObjectId(hash) ? hash : null;
    });

    return (
        <>
            <Flex
                position="sticky"
                px="4"
                py="2"
                justify="between"
                style={{
                    borderBottom: "1px solid var(--gray-a2)",
                }}
            >
                <Box>
                    {/*<Heading>dApp Starter Template</Heading>*/}
                    <h1 className="text-xl font-bold">Home Page</h1>
                </Box>

                <Box>
                    <Flex gap="4" align="center">
                        <Link to="/">Home</Link>
                        <Link to="/counter">Counter</Link>
                        <Link to="/profile">Profile</Link>
                    </Flex>
x                </Box>

                <Box>
                    <ConnectButton />
                </Box>

            </Flex>
            <Container>
                <Container
                    mt="5"
                    pt="2"
                    px="4"
                    style={{ background: "var(--gray-a2)", minHeight: 500 }}
                >
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/counter" element={
                            <Counter id ={"0x7cf73b825e9923df75554435072176295498ebedd23abf5aa373f25b7b99d06b"}  />
                        } />
                        <Route path="/profile" element={<Profile  />} />
                    </Routes>

                    {/*{currentAccount ? (*/}
                    {/*    counterId ? (*/}
                    {/*        <Counter id={counterId} />*/}
                    {/*    ) : (*/}
                    {/*        <CreateCounter*/}
                    {/*            onCreated={(id) => {*/}
                    {/*                window.location.hash = id;*/}
                    {/*                setCounter(id);*/}
                    {/*            }}*/}
                    {/*        />*/}
                    {/*    )*/}
                    {/*) : (*/}
                    {/*    <Heading>Please connect your wallet</Heading>*/}
                    {/*)}*/}
                </Container>
            </Container>
        </>
    );
}

export default App;
