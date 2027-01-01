const assert = require("node:assert/strict");
const {createClient,SupabaseClient} = require("@supabase/supabase-js");
const url = "https://example.invalid";
const options = {auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}};
for (const create of [createClient,(...args)=>new SupabaseClient(...args)]) {
  for (const missing of ["",undefined]) {
    assert.throws(()=>create(missing,"example",options),/supabaseUrl is required/);
    assert.throws(()=>create(url,missing,options),/supabaseKey is required/);
  }
  const client = create(url,"example",options);
  assert(client instanceof SupabaseClient);
  assert.equal(typeof client.from("test").select,"function");
}
console.log("SUPABASE-002,SUPABASE-003,SUPABASE-004,SUPABASE-005 verified");
