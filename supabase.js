const SUPABASE_URL = "https://immjmhscrsjgovnqqork.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_XMtn3hvFVFsB7XcYTvc3iQ_ly1zbZlR";

// Make globally available
window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log("✅ Supabase Connected");