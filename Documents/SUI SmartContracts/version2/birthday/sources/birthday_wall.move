/*module birthday::birthday {
    // use sui::object;
    // use sui::tx_context;
    // use sui::transfer;
    use sui::event;

    /// The individual NFT gift. Each one is a distinct object.
    public struct CelebrationBadge has key, store {
        id: object::UID,
        /// The address of the friend who sent the gift.
        from: address,
        /// The birthday year this gift is for (e.g., 2025).
        year: u64,
        /// A personal message from the friend.
        message: vector<u8>,
    }

    /// Event emitted when a new badge is gifted.
    public struct BadgeGifted has copy, drop {
        from: address,
        to: address,
        year: u64,
        badge_id: object::ID,
    }

    /// Create the badge object and transfer it to the celebrant.
    public(package) fun create_and_gift(
        year: u64,
        message: vector<u8>,
        recipient: address,
        ctx: &mut tx_context::TxContext
    ): object::ID {
        let sender = tx_context::sender(ctx);

        let badge = CelebrationBadge {
            id: object::new(ctx),
            from: sender,
            year,
            message,
        };

        let badge_id = object::id(&badge);

        event::emit(BadgeGifted {
            from: sender,
            to: recipient,
            year,
            badge_id
        });

        transfer::public_transfer(badge, recipient);

        badge_id
    }

    /// Internal helper to consume and delete a badge (storage rebate goes to current owner).
    public(package) fun destroy_badge(badge: CelebrationBadge) {
        let CelebrationBadge { id, from: _, year: _, message: _ } = badge;
        object::delete(id);
    }
}


module birthday::birthday_profile {
    // use sui::object;
    // use sui::tx_context;
    // use sui::transfer;
    use sui::event;
    use sui::table;

    use birthday::birthday::{Self, CelebrationBadge};

    /// A central profile object owned by the celebrant.
    public struct BirthdayProfile has key {
        id: object::UID,
        /// Maps a year -> vector of badge IDs received that year
        badges_by_year: table::Table<u64, vector<object::ID>>,
    }

    /// Event for when a profile is first created.
    public struct ProfileCreated has copy, drop {
        owner: address,
        profile_id: object::ID,
    }

    /// Event for when a collection of badges is burned.
    public struct BadgesBurned has copy, drop {
        owner: address,
        year: u64,
        count: u64,
    }

    /// Create a profile (once per user).
    public fun create_profile(ctx: &mut tx_context::TxContext) {
        let sender = tx_context::sender(ctx);

        let profile = BirthdayProfile {
            id: object::new(ctx),
            badges_by_year: table::new(ctx),
        };

        event::emit(ProfileCreated {
            owner: sender,
            profile_id: object::id(&profile),
        });

        transfer::transfer(profile, sender);
    }

    /// A friend gifts a badge and it’s recorded in the profile.
    public fun gift_badge(
        profile: &mut BirthdayProfile,
        year: u64,
        message: vector<u8>,
        recipient: address,
        ctx: &mut tx_context::TxContext
    ) {
        let badge_id = birthday::create_and_gift(year, message, recipient, ctx);

        if (!table::contains(&profile.badges_by_year, year)) {
            table::add(&mut profile.badges_by_year, year, vector[badge_id]);
        } else {
            let badges = table::borrow_mut(&mut profile.badges_by_year, year);
            vector::push_back(badges, badge_id);
        };
    }

    /// Burn all badges for a given year → celebrant gets SUI storage rebate.
    public fun burn_badges_for_year(
    profile: &mut BirthdayProfile,
    year: u64,
    badges: vector<CelebrationBadge>,  // celebrant must pass them in
    ctx: &mut tx_context::TxContext,
) {
    let owner = tx_context::sender(ctx);

    let stored_ids = table::remove(&mut profile.badges_by_year, year);
    let count = vector::length(&stored_ids);

    // Make sure caller actually provided the same number of badges
    assert!(count == vector::length(&badges), 0);

    let mut i = 0;
    while (i < count) {
        let badge = vector::pop_back(&mut badges);
        birthday::destroy_badge(badge);
        i = i + 1;
    };

    vector::destroy_empty(stored_ids);

    event::emit(BadgesBurned { owner, year, count })
}

    // public fun burn_badges_for_year(
    //     profile: &mut BirthdayProfile,
    //     year: u64,
    //     ctx: &mut tx_context::TxContext,
    // ) {
    //     let owner = tx_context::sender(ctx);

    //     let badge_ids = table::remove(&mut profile.badges_by_year, year);
    //     let count = vector::length(&badge_ids);
    //     let mut i = 0;

    //     while (i < count) {
    //         let badge_id = *vector::borrow(&badge_ids, i);
    //         let badge = object::take<CelebrationBadge>(badge_id);
    //         birthday::destroy_badge(badge);
    //         i = i + 1;
    //     };

    //     vector::destroy_empty(badge_ids);

    //     event::emit(BadgesBurned { owner, year, count });
    // }
}*/
