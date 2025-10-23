import {
    useCurrentAccount,
    useSuiClient,
} from "@mysten/dapp-kit";
import { useEffect, useState } from "react";
import { Button, Flex, Heading, Text } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";

const COUNTER_TYPE = "0xc0ff226f9653377e84b8602629709cd5ad2400c077938bc71fc0b141fdc7ed68::counter::Counter"; // replace with your real type

export function Profile() {
    const account = useCurrentAccount();
    const client = useSuiClient();
    const navigate = useNavigate();

    const [objects, setObjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!account?.address) return;
        setLoading(true);
        client
            .getOwnedObjects({
                owner: account.address,
                filter: { StructType: COUNTER_TYPE },
                options: { showDisplay: true },
            })
            .then((resp) => setObjects(resp.data))
            .finally(() => setLoading(false));
    }, [account, client]);

    if (!account) {
        return <Text>Please connect your wallet</Text>;
    }

    return (
        <Flex direction="column" gap="3">
            <Heading size="4">Your Counters</Heading>

            {loading && <Text>Loading...</Text>}

            {objects.length === 0 && !loading ? (
                <Text>No counters found.</Text>
            ) : (
                objects.map((o) => {
                    const id = o.data?.objectId;
                    const name = o.data?.display?.data?.name || `Counter ${id.slice(0, 6)}...`;

                    return (
                        <Flex
                            key={id}
                            justify="between"
                            align="center"
                            style={{ border: "1px solid var(--gray-a3)", borderRadius: 8, padding: 8 }}
                        >
                            <Text>{name}</Text>
                            <Button onClick={() => navigate(`/counter/${id}`)}>
                                Use this object
                            </Button>
                        </Flex>
                    );
                })
            )}
        </Flex>
    );
}
