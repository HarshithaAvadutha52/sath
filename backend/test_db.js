const supabase = require('./config/supabase');

async function testConnection() {
    console.log("Testing Supabase connection...");
    try {
        const { data, error } = await supabase.from('users').select('*');
        if (error) {
            console.error("Connection Error:", error.message);
        } else {
            console.log("Connection Successful!");
            console.log("Users in DB:", data);
        }
    } catch (err) {
        console.error("Unexpected Error:", err.message);
    }
}

testConnection();