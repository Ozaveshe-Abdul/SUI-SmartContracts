#[allow(lint(self_transfer))]
module birthday::birthday {
    use sui::event;
    use sui::table::{Self, Table};
    // ===== Core Structs =====
    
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

    /// Individual gift badge from a friend
    public struct GiftBadge has key, store {
        id: UID,
        from: address,
        to: address,
        year: u64,
        message: vector<u8>,
        gift_number: u64, // Track multiple gifts from same person
    }

    /// Tracks gifts for harvest dashboard
    public struct GiftTracker has key, store {
        id: UID,
        owner: address,
        total_badges: u64,
        badges_by_year: Table<u64, vector<address>>,
        badges_by_friend: Table<address, u64>,
        unharvested_value: u64,
    }

    // /// Gift packages for bulk gifting
    // public struct GiftPackage has drop {
    //     bronze: u8,   // 5 badges
    //     silver: u8,   // 25 badges  
    //     gold: u8,     // 100 badges
    // }

    // ===== Events =====
    
    public struct BirthdayNFTMinted has drop, copy{
        celebrant: address,
        year: u64,
    }

    public struct BirthdayAgeUpdated has copy, drop {
        celebrant: address,
        new_age: u64,
        year: u64,
    }

    public struct GiftSent has copy, drop {
        from: address,
        to: address,
        year: u64,
        count: u64,
    }

    public struct GiftsHarvested has copy, drop {
        celebrant: address,
        count: u64,
        sui_released: u64,
    }

    public struct PackageGifted has copy, drop {
        from: address,
        to: address,
        package_type: u8,
        total_badges: u64,
    }

    // ===== Constants =====
    
    const STORAGE_REBATE_PER_BADGE: u64 = 1000; // Approximate rebate in MIST
    // const E_NFT_EXISTS: u64 = 1;
    const E_NOT_BIRTHDAY_YEAR: u64 = 2;
    // const E_NO_NFT: u64 = 3;
    const E_NOT_OWNER: u64 = 4;
    const E_INVALID_PACKAGE: u64 = 5;

    // ===== Init Function =====
    
    fun init(_ctx: &mut TxContext) {
        // Module init if needed
    }

    // ===== Core Birthday NFT Functions =====
    
    /// Mint first birthday NFT for a celebrant
    public fun mint_first_birthday_nft(
        birth_year: u64,
        ctx: &mut TxContext
    ) {
        let celebrant = tx_context::sender(ctx);
        
        let nft = BirthdayNFT {
            id: object::new(ctx),
            celebrant,
            birth_year,
            age: 1,
            last_celebrated: birth_year,
            total_celebrations: 1,
            total_gifts_received: 0,
            potential_sui_value: 0,
        };

        let tracker = GiftTracker {
            id: object::new(ctx),
            owner: celebrant,
            total_badges: 0,
            badges_by_year: table::new(ctx),
            badges_by_friend: table::new(ctx),
            unharvested_value: 0,
        };

        event::emit(BirthdayNFTMinted { celebrant, year: birth_year });


        transfer::transfer(nft, celebrant);
        transfer::transfer(tracker, celebrant);
    }

    /// Update age when celebrating a new birthday
    public fun celebrate_birthday(
        nft: &mut BirthdayNFT,
        current_year: u64,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(nft.celebrant == sender, E_NOT_OWNER);
        assert!(nft.last_celebrated < current_year, E_NOT_BIRTHDAY_YEAR);
        
        nft.age = nft.age + 1;
        nft.last_celebrated = current_year;
        nft.total_celebrations = nft.total_celebrations + 1;
        
        event::emit(BirthdayAgeUpdated {
            celebrant: sender,
            new_age: nft.age,
            year: current_year,
        });
    }

    // ===== Gifting Functions (The Economic Engine) =====
    
    /// Gift a single badge - can be called multiple times
    public fun gift_badge(
        celebrant_address: address,
        year: u64,
        message: vector<u8>,
        tracker: &mut GiftTracker,
        celebrant_nft: &mut BirthdayNFT,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        
        // Create the gift badge
        let badge = GiftBadge {
            id: object::new(ctx),
            from: sender,
            to: celebrant_address,
            year,
            message,
            gift_number: get_gift_count(tracker, sender) + 1,
        };
        
        // Update tracker
        update_tracker_on_gift(tracker, sender, year, 1);
        
        // Update celebrant's NFT stats
        celebrant_nft.total_gifts_received = celebrant_nft.total_gifts_received + 1;
        celebrant_nft.potential_sui_value = celebrant_nft.potential_sui_value + STORAGE_REBATE_PER_BADGE;
        
        event::emit(GiftSent {
            from: sender,
            to: celebrant_address,
            year,
            count: 1,
        });
        
        // Transfer badge to celebrant
        transfer::transfer(badge, celebrant_address);
    }

    /// Gift multiple badges at once
    public fun gift_multiple_badges(
        celebrant_address: address,
        year: u64,
        count: u64,
        message: vector<u8>,
        tracker: &mut GiftTracker,
        celebrant_nft: &mut BirthdayNFT,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        let mut i = 0;
        let base_gift_number = get_gift_count(tracker, sender);
        
        while (i < count) {
            let badge = GiftBadge {
                id: object::new(ctx),
                from: sender,
                to: celebrant_address,
                year,
                message,
                gift_number: base_gift_number + i + 1,
            };
            
            transfer::transfer(badge, celebrant_address);
            i = i + 1;
        };
        
        // Update tracker and NFT
        update_tracker_on_gift(tracker, sender, year, count);
        celebrant_nft.total_gifts_received = celebrant_nft.total_gifts_received + count;
        celebrant_nft.potential_sui_value = celebrant_nft.potential_sui_value + (count * STORAGE_REBATE_PER_BADGE);
        
        event::emit(GiftSent {
            from: sender,
            to: celebrant_address,
            year,
            count,
        });
    }

    /// Gift a package (Bronze=5, Silver=25, Gold=100 badges)
    public fun gift_birthday_package(
        celebrant_address: address,
        year: u64,
        package_type: u8, // 1=Bronze, 2=Silver, 3=Gold
        message: vector<u8>,
        tracker: &mut GiftTracker,
        celebrant_nft: &mut BirthdayNFT,
        ctx: &mut TxContext
    ) {
        let count = if (package_type == 1) {
            5
        } else if (package_type == 2) {
            25
        } else if (package_type == 3) {
            100
        } else {
            1
        };
        
        let sender = tx_context::sender(ctx);
        let mut i = 0;
        let base_gift_number = get_gift_count(tracker, sender);
        
        while (i < count) {
            let badge = GiftBadge {
                id: object::new(ctx),
                from: sender,
                to: celebrant_address,
                year,
                message,
                gift_number: base_gift_number + i + 1,
            };
            
            transfer::transfer(badge, celebrant_address);
            i = i + 1;
        };
        
        update_tracker_on_gift(tracker, sender, year, count);
        celebrant_nft.total_gifts_received = celebrant_nft.total_gifts_received + count;
        celebrant_nft.potential_sui_value = celebrant_nft.potential_sui_value + (count * STORAGE_REBATE_PER_BADGE);
        
        event::emit(PackageGifted {
            from: sender,
            to: celebrant_address,
            package_type,
            total_badges: count,
        });
    }

    // ===== Harvest Functions (Convert Gifts to SUI) =====
    
    /// Harvest (burn) a single gift badge for SUI rebate
    public fun harvest_gift(
        badge: GiftBadge,
        tracker: &mut GiftTracker,
        nft: &mut BirthdayNFT,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        assert!(badge.to == sender, E_NOT_OWNER);
        
        // Destroy the badge to get storage rebate
        let GiftBadge { id, from: _, to: _, year: _, message: _, gift_number: _ } = badge;
        object::delete(id);
        
        // Update tracker
        tracker.total_badges = tracker.total_badges - 1;
        tracker.unharvested_value = tracker.unharvested_value - STORAGE_REBATE_PER_BADGE;
        
        // Update NFT
        nft.potential_sui_value = nft.potential_sui_value - STORAGE_REBATE_PER_BADGE;
        
        event::emit(GiftsHarvested {
            celebrant: sender,
            count: 1,
            sui_released: STORAGE_REBATE_PER_BADGE,
        });
    }

    /// Batch harvest multiple gift badges
    public fun harvest_multiple_gifts(
        badges: vector<GiftBadge>,
        tracker: &mut GiftTracker,
        nft: &mut BirthdayNFT,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        let count = vector::length(&badges);
        let mut i = 0;
        let mut objects: vector<GiftBadge> = badges;
        
        while (i < count) {
            let badge = vector::pop_back(&mut objects);
            assert!(badge.to == sender, E_NOT_OWNER);
            
            let GiftBadge { id, from: _, to: _, year: _, message: _, gift_number: _ } = badge;
            object::delete(id);
            i = i + 1;
        };
        
        vector::destroy_empty(objects);
        
        let total_rebate = count * STORAGE_REBATE_PER_BADGE;
        
        // Update tracker
        tracker.total_badges = tracker.total_badges - count;
        tracker.unharvested_value = tracker.unharvested_value - total_rebate;
        
        // Update NFT
        nft.potential_sui_value = nft.potential_sui_value - total_rebate;
        
        event::emit(GiftsHarvested {
            celebrant: sender,
            count,
            sui_released: total_rebate,
        });
    }

    // ===== View Functions =====
    
    public fun get_birthday_info(nft: &BirthdayNFT): (address, u64, u64, u64, u64) {
        (
            nft.celebrant,
            nft.age,
            nft.last_celebrated,
            nft.total_gifts_received,
            nft.potential_sui_value
        )
    }

    public fun get_gift_tracker_info(tracker: &GiftTracker): (u64, u64) {
        (tracker.total_badges, tracker.unharvested_value)
    }

    // ===== Helper Functions =====
    
    fun get_gift_count(tracker: &GiftTracker, friends: address): u64 {
        if (table::contains(&tracker.badges_by_friend, friends)) {
            *table::borrow(&tracker.badges_by_friend, friends)
        } else {
            0
        }
    }

    fun update_tracker_on_gift(
        tracker: &mut GiftTracker,
        sender: address,
        year: u64,
        count: u64
    ) {
        // Update total badges
        tracker.total_badges = tracker.total_badges + count;
        tracker.unharvested_value = tracker.unharvested_value + (count * STORAGE_REBATE_PER_BADGE);
        
        // Update badges by friend
        if (table::contains(&tracker.badges_by_friend, sender)) {
            let current = table::remove(&mut tracker.badges_by_friend, sender);
            table::add(&mut tracker.badges_by_friend, sender, current + count);
        } else {
            table::add(&mut tracker.badges_by_friend, sender, count);
        };
        
        // Update badges by year
        if (table::contains(&tracker.badges_by_year, year)) {
            let senders = table::borrow_mut(&mut tracker.badges_by_year, year);
            vector::push_back(senders, sender);
        } else {
            let mut senders = vector::empty<address>();
            vector::push_back(&mut senders, sender);
            table::add(&mut tracker.badges_by_year, year, senders);
        };
    }

    // ===== Test Functions (remove in production) =====
    
    #[test_only]
    public fun init_for_testing(ctx: &mut TxContext) {
        init(ctx)
    }
}
