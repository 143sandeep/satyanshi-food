
 const SUPABASE_URL = "https://sinartfqfttxgnksqjjj.supabase.co";

// Mee actual Supabase anon/publishable key ikkada pettandi
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpbmFydGZxZnR0eGdua3NxampqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5Mjg0OTAsImV4cCI6MjExMjUwNDQ5MH0.hSK70nr8ckaFeeIxjmsvB7LzbjPcAccOxPPyK-g9q6c";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
window.supabaseClient = supabaseClient;

console.log("Supabase Connected Successfully!");

async function testProducts() {
    const { data, error } = await supabaseClient
        .from("products")
        .select("*");

    if (error) {
        console.log("Products Error:", error.message);
    } else {
        console.log("Products:", data);
    }
}

testProducts()