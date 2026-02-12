require('dotenv').config({ path: '../.env' });
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error("Missing SUPABASE_URL or VITE_SUPABASE_SERVICE_ROLE_KEY in .env");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

const DUMMY_USERS = [
    { email: 'rohan@aktu.ac.in', display_name: 'Rohan Sharma', branch: 'CSE', year: 3, xp: 12500, level: 13, gold: 500 },
    { email: 'priya@aktu.ac.in', display_name: 'Priya Verma', branch: 'IT', year: 2, xp: 9800, level: 10, gold: 350 },
    { email: 'amit@aktu.ac.in', display_name: 'Amit Singh', branch: 'ME', year: 4, xp: 15400, level: 16, gold: 800 },
    { email: 'sneha@aktu.ac.in', display_name: 'Sneha Gupta', branch: 'ECE', year: 1, xp: 4500, level: 5, gold: 120 },
    { email: 'vikram@aktu.ac.in', display_name: 'Vikram Patel', branch: 'CE', year: 3, xp: 11200, level: 12, gold: 450 }
];

async function seedLeaderboard() {
    console.log("Seeding Leaderboard...");

    for (const user of DUMMY_USERS) {
        // 1. Create User in Auth (Fake it by just creating profile if possible, strictly auth is hard to seed without admin API)
        // Actually, we can just insert into 'profiles' depending on constraints.
        // 'profiles.id' references 'auth.users.id'. 
        // We can't easily insert into auth.users without admin API.

        // Alternative: Just update existing profiles if they exist?
        // Or check if we can insert random UUIDs? (Only if FK constraint isn't enforced or we use real IDs)
        // Initial setup likely has FK constraint.

        // Plan B: List existing users and update them.
        const { data: users, error: userError } = await supabase.auth.admin.listUsers();

        if (users && users.users.length > 0) {
            console.log(`Found ${users.users.length} existing users. updating them...`);
            const targetUser = users.users[0]; // Just update the first user to be top rank for now

            const { error } = await supabase
                .from('profiles')
                .update({ xp: 15000, level: 16, display_name: 'Admin User (King)' })
                .eq('id', targetUser.id);

            if (error) console.error("Failed to update profile:", error);
            else console.log("Updated Admin User with 15000 XP");

        } else {
            console.log("No users found to update. Cannot seed profiles due to FK constraints.");
        }
    }
}

// Since I don't have full admin auth client easily accessible (SERVICE_KEY might work for auth.admin), let's try.
async function verifyAndSeed() {
    try {
        const { data: { users }, error } = await supabase.auth.admin.listUsers();
        if (error) throw error;

        console.log(`Found ${users.length} users.`);

        // Update the first user found to be a "Champion"
        if (users.length > 0) {
            await supabase.from('profiles').update({
                xp: 2500,
                level: 3,
                display_name: 'Quest Master'
            }).eq('id', users[0].id);
            console.log("Boosted User 1");
        }
    } catch (e) {
        console.error("Seeding failed:", e.message);
    }
}

verifyAndSeed();
