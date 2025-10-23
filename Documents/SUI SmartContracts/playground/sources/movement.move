module playground::movement;

public struct Bike<T, U> {
    name: T,
    ability: U
}

public(package) fun turn_left(){
    let left = b"turning left".to_string();
}

// public(package) fun park<T, U>(first: T, second: U):  Bike<T, U>{
//     let right = b"object1q turning right".to_string();

//     Bike{
//         name: T,
//         ability: U
//     }
// }