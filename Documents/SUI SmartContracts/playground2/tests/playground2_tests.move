
#[test_only]
module playground2::playground2_tests;
// uncomment this line to import the module
// use playground2::playground2;
use std::string::String;
use std::debug::print;
use playground2::playground2::sum;
use sui::test_utils::assert_eq;
use playground2::attendants::{Person,  createPerson};
use playground2::attendants::get_stack;
use playground2::attendants::read_person;
use playground2::attendants::Attendance;
use std::vector::empty;
use playground2::attendants::mark_person;
// use std::unit_test::assert_eq;
// use std::u64;

const ENotImplemented: u64 = 0;

// public enum Status has drop, store{
//     PRESENT,
//     ABSENT
// }

// public enum Stack has drop, store {
//     DEV,
//     DESIGN,
//     MEDIA
// }

#[test]
fun test_playground2() {
    let greet: String = b"We are moving".to_string();
     print(&greet);
     let x: u64 = 2 + 2;
     print(&x);     
}

#[test]
fun test_sum(){
    let ans: u64 = sum(4);
    assert_eq(ans, 6)
}

#[test]
fun test_create_person(){
    let stack = get_stack(b"D");
    let person1: Person = createPerson(b"Abdul", stack);
    let (name, stack) = read_person(&person1);
    assert_eq(name, b"Abdul");
    assert_eq(stack, stack)
}

#[test]
fun test_mark_attendance() {
    let mut attendance: vector<Attendance> = empty();

    let stack = get_stack(b"DE");
    let person2: Person = createPerson(b"Mathew", stack);

    mark_person(&mut attendance, &person2);

    assert_eq(vector::length(&attendance), 1)

}

#[test, expected_failure(abort_code = ::playground2::playground2_tests::ENotImplemented)]
fun test_playground2_fail() {
    abort ENotImplemented
}

