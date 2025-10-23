
import {WalletStatus} from "../components/WalletStatus.tsx";

import {useNavigate} from "react-router-dom"
// import BirthdayWallPost from "./BirthdayWall.tsx";
import LandingPage from "./LandingPage.tsx";

export default function Home() {
    // const navigate = useNavigate()
    return (
        <>
            <LandingPage />
            {/*<Flex
                position="sticky"
                px="4"
                py="2"
                justify="between"
                style={{
                    borderBottom: "1px solid var(--gray-a2)",
                }}
            >
                <Box>
                    <Heading>Home of Birthdays</Heading>
                </Box>

                <Box>
                    <ConnectButton />
                </Box>
            </Flex>
            <Container>
                <Flex
                    px="4"
                    py="2"
                    justify="center" >
                    <Button mr={"4"} onClick={()=> navigate("/pages/MintBirthday")}>Mint Your Birthday</Button>
                    <Button ml={"4"} onClick={()=> navigate("/pages/celebrate")}>Celebrate a Friend</Button>
                </Flex>

                <Container
                    mt="5"
                    pt="2"
                    px="4"
                    style={{ background: "var(--gray-a2)", minHeight: 500 }}
                >
                    <WalletStatus />

                    <hr style={{width: '100%', border: '1px solid var(--gray-a2)', margin: '20px 0'}} />
                    <BirthdayWallPost />

                </Container>
            </Container>*/}
        </>
    )
}
