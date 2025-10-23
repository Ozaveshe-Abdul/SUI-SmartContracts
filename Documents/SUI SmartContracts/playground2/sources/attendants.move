module playground2::attendants;

// use sui::table::Table;

// use std::string::String;

use std::debug::print;
use sui::bag::Bag;
use sui::bag;

public struct Person has drop, store{
  name: vector<u8>,
  stack: Stack
}

public struct Attendance has drop{
    name: vector<u8>,
    status: Status
}

public struct AttendanceBag has key {
    id: UID,
    items: Bag
}

public enum Status has drop, store{
    PRESENT,
    ABSENT
}

public enum Stack has copy, drop, store {
    DEV,
    DESIGN,
    MEDIA
}

public fun get_stack(id: vector<u8>): Stack {
    let stack: Stack;

    if(id == b"D") {
        stack = Stack::DEV
    } else if (id == b"DE") {
        stack = Stack::DESIGN
    } else {
        stack = Stack::MEDIA
    };

    stack
}

public fun createPerson(name: vector<u8>, stack: Stack): Person {
    Person{
        name: name,
        stack: stack
    }
}

public fun read_person(person: &Person) :(vector<u8>, Stack){
    (person.name, person.stack)
} 

public fun mark_person(attendance_bag: &mut AttendanceBag, person: &Person) {
    // let attendants: Table<vector<u8>, Status> = new Table();
    // vector::push_back(&mut attendance(person), Table(Person.name, Status.PRESENT))
    let atd = Attendance {
        name: person.name,
        status: Status::PRESENT
    };
    

    print(&b"========== MARKING PERSON ==========");
    print(&atd.name);
    print(&atd.status);

    bag::add(&mut attendance_bag.items, person.name, Status::PRESENT)

    // vector::push_back(attendance, atd)

}

public fun check_attendance(attendance_bag: &AttendanceBag, person: &Person) {
    let result: Status = bag::borrow(&attendance_bag.items, &person.name);
    // assert()
}