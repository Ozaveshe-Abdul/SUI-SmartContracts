module birthday::birthday_claim;
// use sui::tx_context::TxContext;
use std::string::String;
use birthday::birthday_nft::{Self, BirthdayNFT, get_nft_values};
use birthday::birthday_badge;
use birthday::birthday_wall;

/// 🎉 Claim yearly birthday badge
/// - Ensures only 1 claim per year
/// - Updates NFT with last claimed year
/// - Auto-posts to global wall
public fun claim_yearly(nft: &mut BirthdayNFT, msg: vector<u8>, current_year: u64, ctx: &mut TxContext) {
    let last = birthday_nft::last_claimed_year(nft);
    let (name,_birthday, message,_last_claimed_year,) = get_nft_values(nft);

    assert!(current_year > last, 0);

    birthday_badge::mint_badge(name, current_year, ctx);
    birthday_nft::update_claim_year(nft, msg, current_year);

    // 🪄 Auto-post claim event to wall
    birthday_wall::post_auto(
        ctx.sender(),
        name,
        message,
        current_year,
    );
}

