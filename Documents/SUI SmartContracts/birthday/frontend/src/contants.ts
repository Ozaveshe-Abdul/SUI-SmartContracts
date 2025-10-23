// const PACKAGE_ID = 0x8c510f2c8defc02fa8bd0214f344902fd36cf7442a1c0dfabc4a2a630b00cc16
export const DEVNET_COUNTER_PACKAGE_ID = "0xTODO";
export const TESTNET_BIRTHDAY_PACKAGE_ID = "0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5";
export const MAINNET_COUNTER_PACKAGE_ID = "0xTODO";
// 0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5
// OLD 0xc0ff226f9653377e84b8602629709cd5ad2400c077938bc71fc0b141fdc7ed68
// 0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5
// objectid 0x063b59ec06a2b3393ee9408e11daef7a3221e61c4b633173768dc36eb65a2413

/*sui client publish
    [warning] Client/Server api version mismatch, client api version : 1.55.0, server api version : 1.56.1
    [Note]: Dependency sources are no longer verified automatically during publication and upgrade. You can pass the `--verify-deps` option if you would like to verify them as part of publication or upgrade.
    INCLUDING DEPENDENCY Bridge
INCLUDING DEPENDENCY SuiSystem
INCLUDING DEPENDENCY Sui
INCLUDING DEPENDENCY MoveStdlib
BUILDING birthday
Total number of linter warnings suppressed: 2 (unique lints: 1)
Skipping dependency verification
Transaction Digest: GoNA6N4Ct6LMorcmKTNBM1DtaYv6UNjngZHkys2tuWT
╭──────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Data                                                                                             │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Sender: 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3                                   │
│ Gas Owner: 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3                                │
│ Gas Budget: 27916000 MIST                                                                                    │
│ Gas Price: 1000 MIST                                                                                         │
│ Gas Payment:                                                                                                 │
│  ┌──                                                                                                         │
│  │ ID: 0x97a813b71cee0e6d3a54dda4ae9fa75c53b862edce1d8810d4891f77b5adbd06                                    │
│  │ Version: 349180585                                                                                        │
│  │ Digest: D7axDkegExhuTnwcKmq6HMsQtjeExF5dRgozCAsm7QYv                                                      │
│  └──                                                                                                         │
│                                                                                                              │
│ Transaction Kind: Programmable                                                                               │
│ ╭──────────────────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Input Objects                                                                                            │ │
│ ├──────────────────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0   Pure Arg: Type: address, Value: "0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3" │ │
│ ╰──────────────────────────────────────────────────────────────────────────────────────────────────────────╯ │
│ ╭─────────────────────────────────────────────────────────────────────────╮                                  │
│ │ Commands                                                                │                                  │
│ ├─────────────────────────────────────────────────────────────────────────┤                                  │
│ │ 0  Publish:                                                             │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Dependencies:                                                        │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000001 │                                  │
│ │  │   0x0000000000000000000000000000000000000000000000000000000000000002 │                                  │
│ │  └                                                                      │                                  │
│ │                                                                         │                                  │
│ │ 1  TransferObjects:                                                     │                                  │
│ │  ┌                                                                      │                                  │
│ │  │ Arguments:                                                           │                                  │
│ │  │   Result 0                                                           │                                  │
│ │  │ Address: Input  0                                                    │                                  │
│ │  └                                                                      │                                  │
│ ╰─────────────────────────────────────────────────────────────────────────╯                                  │
│                                                                                                              │
│ Signatures:                                                                                                  │
│    Ws1n9A8PWlCW60P7oJtYYmlDO9sHDzmANrXk8EJPKyvIr/GYiEIcqC4wWAYCWK5/EReCi+zSu5FRJ2AhPwtrCg==                  │
│                                                                                                              │
╰──────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Effects                                                                               │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Digest: GoNA6N4Ct6LMorcmKTNBM1DtaYv6UNjngZHkys2tuWT                                               │
│ Status: Success                                                                                   │
│ Executed Epoch: 857                                                                               │
│                                                                                                   │
│ Created Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x063b59ec06a2b3393ee9408e11daef7a3221e61c4b633173768dc36eb65a2413                         │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 )  │
│  │ Version: 349180586                                                                             │
│  │ Digest: 9AjeLRZ69w2yfBH84Mtihu9VRAPLUsRDgqQrK5Nb5n2x                                           │
│  └──                                                                                              │
│  ┌──                                                                                              │
│  │ ID: 0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5                         │
│  │ Owner: Immutable                                                                               │
│  │ Version: 1                                                                                     │
│  │ Digest: CVPUCEirrJEU4LCzMphS7T3piamuDq7j1hBD3g3By9ps                                           │
│  └──                                                                                              │
│ Mutated Objects:                                                                                  │
│  ┌──                                                                                              │
│  │ ID: 0x97a813b71cee0e6d3a54dda4ae9fa75c53b862edce1d8810d4891f77b5adbd06                         │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 )  │
│  │ Version: 349180586                                                                             │
│  │ Digest: 5oAtuBD59GvXJJqFELXzwkSAxAc76dC2SaiCCJ6UcHrm                                           │
│  └──                                                                                              │
│ Gas Object:                                                                                       │
│  ┌──                                                                                              │
│  │ ID: 0x97a813b71cee0e6d3a54dda4ae9fa75c53b862edce1d8810d4891f77b5adbd06                         │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 )  │
│  │ Version: 349180586                                                                             │
│  │ Digest: 5oAtuBD59GvXJJqFELXzwkSAxAc76dC2SaiCCJ6UcHrm                                           │
│  └──                                                                                              │
│ Gas Cost Summary:                                                                                 │
│    Storage Cost: 25916000 MIST                                                                    │
│    Computation Cost: 1000000 MIST                                                                 │
│    Storage Rebate: 978120 MIST                                                                    │
│    Non-refundable Storage Fee: 9880 MIST                                                          │
│                                                                                                   │
│ Transaction Dependencies:                                                                         │
│    Dd9pn1zFcSJjinxQewFd2gQdR4XKsHxFioD5MYnwLZQz                                                   │
│    Hgpvaux7XLsEQSVDAXFXxiqtfvtgmbFmrNa7rDH3z3um                                                   │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────╮
│ No transaction block events │
╰─────────────────────────────╯

╭──────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Object Changes                                                                                   │
├──────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Created Objects:                                                                                 │
│  ┌──                                                                                             │
│  │ ObjectID: 0x063b59ec06a2b3393ee9408e11daef7a3221e61c4b633173768dc36eb65a2413                  │
│  │ Sender: 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3                    │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 ) │
│  │ ObjectType: 0x2::package::UpgradeCap                                                          │
│  │ Version: 349180586                                                                            │
│  │ Digest: 9AjeLRZ69w2yfBH84Mtihu9VRAPLUsRDgqQrK5Nb5n2x                                          │
│  └──                                                                                             │
│ Mutated Objects:                                                                                 │
│  ┌──                                                                                             │
│  │ ObjectID: 0x97a813b71cee0e6d3a54dda4ae9fa75c53b862edce1d8810d4891f77b5adbd06                  │
│  │ Sender: 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3                    │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 ) │
│  │ ObjectType: 0x2::coin::Coin<0x2::sui::SUI>                                                    │
│  │ Version: 349180586                                                                            │
│  │ Digest: 5oAtuBD59GvXJJqFELXzwkSAxAc76dC2SaiCCJ6UcHrm                                          │
│  └──                                                                                             │
│ Published Objects:                                                                               │
│  ┌──                                                                                             │
│  │ PackageID: 0xa1321056ddb2d418c157cba87d2682e68c00accac09d8780a5919fe57e6d89f5                 │
│  │ Version: 1                                                                                    │
│  │ Digest: CVPUCEirrJEU4LCzMphS7T3piamuDq7j1hBD3g3By9ps                                          │
│  │ Modules: birthday_badge, birthday_claim, birthday_nft, birthday_wall                          │
│  └──                                                                                             │
╰──────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Balance Changes                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ┌──                                                                                              │
│  │ Owner: Account Address ( 0xae1ab83dbcc64b2e27e22fae7e05ec46416149acef14a30bd0ccdf7b636250c3 )  │
│  │ CoinType: 0x2::sui::SUI                                                                        │
│  │ Amount: -25937880                                                                              │
│  └──                                                                                              │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
ozaveshe-abdul@ozaveshe-abdul-thinkpad:~/Documents/SUI SmartContracts/birthday$ */

