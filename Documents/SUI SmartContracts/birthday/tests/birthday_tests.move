#[test_only]
module birthday::birthday_tests;
// // uncomment this line to import the module
// use birthday::birthday_nft::{BirthdayNFT, mint_birthday_nft};
// use std::string

// // const ENotImplemented: u64 = 0;

// #[test]
// fun test_birthday() {
//     // pass
// }
    
// //
// // ======================
// // Unit Tests
// // ======================
// //

// /// Test that minting emits an event
// #[test]
// fun test_mint_birthday_event() {
//     let mut ctx = tx_context::new_for_testing(@0xBEEF);

//     // Call the mint function
//     mint_birthday_nft(
//         string::utf8(b"Alice"),
//         string::utf8(b"10-09-2025"),
//         string::utf8(b"Happy Birthday!"),
//         &mut ctx
//     );

//     // Fetch all emitted events
//     let events = event::all_events<BirthdayMinted>(&mut ctx);
//     debug::print(&events);

//     // Assertions
//     assert!(vector::length(&events) == 1, 0);

//     let e = vector::borrow(&events, 0);
//     assert!(e.owner == @0xBEEF, 1);
//     assert!(string::length(&e.name) > 0, 2);
//     assert!(string::length(&e.birthday) > 0, 3);
// }

// /// Test that the NFT is transferred to the caller
// #[test]
// fun test_mint_birthday_nft_transfer() {
//     let mut ctx = tx_context::new_for_testing(@0xCAFE);

//     // Mint an NFT
//     mint_birthday_nft(
//         string::utf8(b"Bob"),
//         string::utf8(b"11-09-2025"),
//         string::utf8(b"Cheers!"),
//         &mut ctx
//     );

//     // Collect all transferred objects
//     let objects: vector<BirthdayNFT> = transfer::take_all<BirthdayNFT>(&mut ctx);
//     debug::print(&objects);

//     // Assertions
//     assert!(vector::length(&objects) == 1, 10);

//     let nft_ref = vector::borrow(&objects, 0);
//     assert!(nft_ref.creator == @0xCAFE, 11);
//     assert!(string::length(&nft_ref.name) > 0, 12);
//     assert!(string::length(&nft_ref.birthday) > 0, 13);
// }
// }

// // #[test, expected_failure(abort_code = ::birthday::birthday_tests::ENotImplemented)]
// // fun test_birthday_fail() {
// // abort ENotImplemented
// // }
#[test]
fun test_if() {
let x = 5;
// `x > 0` is a boolean expression.
if (x > 0) {
std::debug::print(&b"X is bigger than 0".to_string())
};
}

#[test]
fun test_if_else() {
let x = 5;
let y = if (x > 0) {
1
} else {
0
};
assert!(y == 1);
}
