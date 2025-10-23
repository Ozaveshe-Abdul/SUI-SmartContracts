/// Module: hello_world
module hello_world::hello_world;


// For Move coding conventions, see
// https://docs.sui.io/concepts/sui-move-concepts/conventions
// Imports the `String` type from the Standard Library
use std::string::String;


/// Returns the "Hello, World!" as a `String`.
public fun hello_world(): String {
    b"Hello, World!".to_string()
}

/// A struct representing an artist.
public struct Artist has drop {
/// The name of the artist.
    name: String,
}
/// A struct representing a music record.
public struct Record has drop{
    /// The title of the record.
    title: String,
    /// The artist of the record. Uses the `Artist` type.
    artist: Artist,
    /// The year the record was released.
    year: u16,
    /// Whether the record is a debut album.
    is_debut: bool,
    /// The edition of the record.
    edition: Option<u16>,
}

fun init(ctx: &mut TxtContext){
let mut artist = Artist {
name: b"The Beatles".to_string()
};

// Access the `name` field of the `Artist` struct.
let artist_name = artist.name;
// Access a field of the `Artist` struct.
assert!(artist.name == b"The Beatles".to_string());
// Mutate the `name` field of the `Artist` struct.
artist.name = b"Led Zeppelin".to_string();
// Check that the `name` field has been mutated.
assert!(artist.name == b"Led Zeppelin".to_string());
}



