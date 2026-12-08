import { supabase } from "./supabase.js";

console.log("TEST SCRIPT IS RUNNING!");

async function testConnection() {
    const { data, error } = await supabase
        .from("mmr_subjects")
        .select("*")
        .limit(1);

    if (error) {
        console.error("SUPABASE ERROR:", error.message);
        return;
    }

    console.log("SUPABASE CONNECTED!");
    console.log(data);
}

testConnection();