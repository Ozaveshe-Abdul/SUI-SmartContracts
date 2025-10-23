// BirthdayNftCard.tsx
import { Card, Inset } from "@radix-ui/themes";
import {BirthdayNft} from "../types/types.ts";

/*type BirthdayNft = {
    name: string;
    birthday: string;
    message: string;
    year: number;
};*/

export default function BirthdayNftCard({ nft }: { nft: BirthdayNft }) {
    return (
        <Card
            style={{
                width: "320px",
                borderRadius: "16px",
                background: "linear-gradient(145deg, #4facfe, #00f2fe)",
                color: "white",
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                overflow: "hidden",
            }}
        >
            <Inset clip="padding-box" style={{ padding: "20px" }}>
                <h2 style={{ fontSize: "1.5rem", marginBottom: "8px" }}>{nft.name} 🎂</h2>
                <p style={{ fontSize: "1rem", marginBottom: "6px" }}>
                    <strong>Birthday:</strong> {nft.birthday}
                </p>
                <p style={{ fontSize: "1rem", marginBottom: "6px" }}>
                    <strong>Year:</strong> {nft.year}
                </p>
                <p
                    style={{
                        marginTop: "12px",
                        fontStyle: "italic",
                        color: "rgba(255,255,255,0.9)",
                    }}
                >
                    “{nft.message}”
                </p>
            </Inset>
        </Card>
    );
}
