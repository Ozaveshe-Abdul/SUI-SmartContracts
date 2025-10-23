import {Button} from "@radix-ui/themes";
import {useState} from "react";

export default function MyButton({onclick}: {onclick: Function}) {
    const [isPending, setState] = useState<boolean>(false)
    return (
        <Button
            mt="4"
            onClick={onclick}
            disabled={isPending}
            style={{
                width: "100%",
                background:
                    "linear-gradient(135deg, rgba(99,102,241,1) 0%, rgba(236,72,153,1) 100%)",
                color: "white",
            }}
        >
            {isPending ? "Sending..." : "Send Gift"}
        </Button>
    )
}
