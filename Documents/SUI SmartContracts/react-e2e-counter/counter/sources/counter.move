// #[allow(duplicate_alias)]
#[allow(lint(self_transfer))]
/// Module: counter
module counter::counter;
use sui::object;
use sui::object::id;
// use sui::object;

/// for a counter object
public struct Counter has key {
    id: UID,
    owner: address,
    value: u64
}

/// Main Birthday NFT - owned by celebrant
public struct BirthdayNFT has key, store {
    id: UID,
    celebrant: address,
    birth_year: u64,
    age: u64,
    last_celebrated: u64,
    total_celebrations: u64,
    total_gifts_received: u64,
    potential_sui_value: u64, // Track rebate potential
}

fun init(ctx: &mut TxContext) {
    transfer::transfer(BirthdayNFT{
        id: object::new(ctx),
        celebrant: ctx.sender(),
        birth_year: 2025,
        age: 17,
        last_celebrated: 2024,
        total_celebrations: 0,
        total_gifts_received: 10,
        potential_sui_value: 10,
    }, ctx.sender())
}


public fun create(ctx: &mut TxContext) {
    transfer::share_object(Counter {
        id: object::new(ctx),
        owner: ctx.sender(),
        value: 0
    });
}

public fun increment(counter: &mut Counter) {
    counter.value = counter.value + 1;
}

public fun set_value(counter: &mut Counter, value: u64, ctx: &TxContext) {
    assert!(counter.owner == ctx.sender(), 0);
    counter.value = value;
}

public fun burn_counter(counter: Counter, ctx: &TxContext) {
    assert!(counter.owner == ctx.sender(), 0);
    let Counter{ id, owner:_, value:_} = counter;
    // object::delete(id);
    id.delete();
}

public fun burn_nft(nft: BirthdayNFT, ctx: &TxContext) {
    // assert!(nft.owner == ctx.sender(), 0);
    let BirthdayNFT{ id, celebrant: _,
        birth_year: _,
        age: _,
        last_celebrated: _,
        total_celebrations: _,
        total_gifts_received: _,
        potential_sui_value: _, } = nft;
    // object::delete(id);
    id.delete();
}

// For Move coding conventions, see
// https://docs.sui.io/concepts/sui-move-concepts/conventions


