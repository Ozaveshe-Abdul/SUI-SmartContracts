/// Module: playground
module playground::playground;

use playground::object::{Self, Car};
use fun playground::object::start as Car.sta;
use playground::movement;


// For Move coding conventions, see
// https://docs.sui.io/concepts/sui-move-concepts/conventions


fun main(ctx: &mut TxContext, car: &mut Car) {
    // let mut car = object::new_car(ctx);

    car.sta();
    car.start();
    car.turn_left();
    car.turn_right();
    // let state = car.stop();

    // car.destory();
    // object::destory(car)
    // movement::turn_right<Car>(car)
}