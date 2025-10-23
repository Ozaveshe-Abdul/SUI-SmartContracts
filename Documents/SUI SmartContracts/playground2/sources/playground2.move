/// Module: playground2
module playground2::playground2;


// For Move coding conventions, see
// https://docs.sui.io/concepts/sui-move-concepts/conventions


use std::debug::print;

fun init(ctx: &TxContext){
    let y: u64 = ctx.epoch_timestamp_ms();
    print(&y);
    sum(2);
}

public fun sum(x: u64): u64{
    let x: u64 = 2 + x;
    print(&x);

    x
}
