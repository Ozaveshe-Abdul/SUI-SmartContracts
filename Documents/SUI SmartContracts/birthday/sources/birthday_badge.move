#[allow(lint(self_transfer))]
module birthday::birthday_badge {
    use std::string::String;
    // use sui::object::{Self, UID};
    // use sui::tx_context::TxContext;
    // use sui::transfer;

    /// 🎖 Yearly Birthday Badge
    /// - Minted each time recipient claims
    /// - Linked to their BirthdayNFT
    public struct BirthdayBadge has key, store {
        id: UID,
        owner_name: String,
        year: u64,
    }

    public(package) fun mint_badge(minter_name: String, year: u64, ctx: &mut TxContext) {
        let badge = BirthdayBadge {
            id: object::new(ctx),
            owner_name: minter_name,
            year,
        };
        transfer::public_transfer(badge, ctx.sender());
    }
}
