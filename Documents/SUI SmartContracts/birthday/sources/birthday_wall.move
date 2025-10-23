#[allow(lint(self_transfer))]
module birthday::birthday_wall;
use std::string::String;
use std::string;
// use sui::tx_context::TxContext;
use sui::event;

/// 🧱 Global Birthday Wall
/// - Event-based (cheap, scalable, immutable)
/// - Populated automatically from mints & claims
public struct BirthdayWallPost has copy, drop {
    sender: address,
    name: String,
    message: String,
    year: u64,
}

/// Open wall posting (optional) entry
public fun post(
    name: vector<u8>,
    message: vector<u8>,
    year: u64,
    ctx: &mut TxContext,
) {
    let sender = ctx.sender();
    event::emit(BirthdayWallPost {
        sender,
        name: string::utf8(name),
        message: string::utf8(message),
        year,
    });
}

/// Internal auto-post used by other modules
public(package) fun post_auto(
    sender: address,
    name: String,
    message: String,
    year: u64,
    // ctx: &TxContext,
) {
    // let _senda = ctx.sender();

    event::emit(BirthdayWallPost {
        sender,
        name,
        message,
        year,
    });
}

