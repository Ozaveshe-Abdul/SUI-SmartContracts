#[allow(lint(self_transfer))]
module birthday::birthday_nft;
use std::string::String;
use std::string;
// use sui::object::{UID, ID};
// use sui::tx_context::{Self, TxContext};
// use sui::transfer;
use sui::event;
use birthday::birthday_wall;
//

// #[error]
// const ENotOwner: vector<u8> = b"Not the gift owner";
/// 🎂 Core Birthday NFT
/// - Stores name, birthday, message, last_claimed_year
/// - Mint for self OR gift to others
/// - Auto-posts to global wall on mint
public struct BirthdayNFT has key, store {
    id: UID,
    name: String,
    birthday: String,
    message: String,
    last_claimed_year: u64,
}

public struct BirthdayGiftNFT has key, store {
    id: UID,
    sender_name: String,
    creator: address,
    message: String,
    year: u64,
}

public struct BirthdayMinted has copy, drop {
    object_id: ID,
    creator: address,
    name: String,
    birthday: String,
}

public struct BirthdayGifted has copy, drop {
    object_id: ID,
    creator: address,
    recipient: address,
    sender_name: String,
    message: String,
}

/// Mint NFT for yourself entry
public fun mint(
    name: vector<u8>,
    birthday: vector<u8>,
    message: vector<u8>,
    ctx: &mut TxContext,
) {
    let sender = ctx.sender();
    let nft = BirthdayNFT {
        id: object::new(ctx),
        name: string::utf8(name),
        birthday: string::utf8(birthday),
        message: string::utf8(message),
        last_claimed_year: 0,
    };

    event::emit(BirthdayMinted {
        object_id: object::id(&nft),
        creator: sender,
        name: nft.name,
        birthday: nft.birthday,
    });

    // 🪄 Auto-post to wall
    birthday_wall::post_auto(
        sender,
        nft.name,
        nft.message,
        0, // year 0 = mint event
    );

    transfer::public_transfer(nft, sender);
}

/// Mint NFT as a gift to someone else entry
public fun mint_for(
    recipient: address,
    sender_name: vector<u8>,
    message: vector<u8>,
    year: u64,
    ctx: &mut TxContext,
) {
    let sender = ctx.sender();
    let nft = BirthdayGiftNFT {
        id: object::new(ctx),
        sender_name: string::utf8(sender_name),
        creator: sender,
        message: string::utf8(message),
        year,
    };

    event::emit(BirthdayGifted {
        object_id: object::id(&nft),
        creator: sender,
        recipient,
        sender_name: nft.sender_name,
        message: nft.message,
    });

    // 🪄 Auto-post to wall (on recipient’s behalf)
    birthday_wall::post_auto(
        recipient,
        nft.sender_name,
        nft.message,
        0,
    );

    transfer::public_transfer(nft, recipient);
}

public fun redeem_gft(gift: BirthdayGiftNFT) {
    let BirthdayGiftNFT{id, sender_name: _, creator: _, message: _, year: _} = gift;
    id.delete()
}

public fun redeem_NFT(gift: BirthdayNFT) {
    let BirthdayNFT{id, name: _, birthday: _, message: _, last_claimed_year: _} = gift;
    id.delete()
}

/// Helpers for yearly claims
public(package) fun last_claimed_year(n: &BirthdayNFT): u64 { n.last_claimed_year }
public(package) fun update_claim_year(n: &mut BirthdayNFT, message: vector<u8>, year: u64) {
    n.message = string::utf8(message);
    n.last_claimed_year = year;
}

public(package) fun get_nft_values(nft: &BirthdayNFT): (String, String, String, u64) {

(   
    nft.name,
    nft.birthday,
    nft.message,
    nft.last_claimed_year,)
}

