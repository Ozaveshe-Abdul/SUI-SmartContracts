module playground::object;


use std::string::String;
use playground::movement;
use sui::transfer::public_transfer;
use sui::object::UID;
use sui::clock::Clock;

public struct Car has key{
    id: UID,
    name: String,
    color: String,
    state: State
}

public enum State has copy, drop, store{
    Stop,
    Moved_left,
    Moved_right,
    Moving
}

public fun start(car: &mut Car) {
    car.state = State::Moving
}

public(package) fun turn_left(car: &mut Car){
    let left = b"turning left".to_string();
    car.state = State::Moved_left
}

public(package) fun turn_right(car: &mut Car){
    car.state = State::Moved_right
}

public(package) fun stop(car: &mut Car): State{
    car.state = State::Stop;
    car.state
}

public fun new_car(ctx: &mut TxContext): Car {
   Car{
        id: object::new(ctx),
        name: b"Lexus".to_string(), 
        color: b"Red".to_string(), 
        state: State::Stop
    }
    
    // transfer::public_transfer(car, ctx.sender());
   
    // car
}

public fun destory(car: Car) {
    Car{id, name: _, color: _, state: _} = car;
    object::delete(id)
}

fun init(ctx: &mut TxContext) {
    let mut car = Car{
        id: object::new(ctx),
        name: b"Lexus".to_string(), 
        color: b"Red".to_string(), 
        state: State::Stop
        };

//     let me = ctx.sender();
// let epoch = ctx.epoch();
// let digest = ctx.digest();
    // let clock: &Clock = &Clock();
    // let time: u64 = clock.timestamp_ms();

    car.start();
    car.turn_left();
    car.turn_right();
    car.stop();

    car.destory()
    // movement::park<Car>(car);
}

// public struct UID has store, drop {
// id: ID
// }
// /// ID is a wrapper around an address
// public struct ID has store, drop {
// bytes: address
// }
