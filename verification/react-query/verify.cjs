const assert = require("node:assert/strict");
const {createElement:h} = require("react");
const {renderToString} = require("react-dom/server");
const q = require("@tanstack/react-query");
const client = new q.QueryClient();
function render(fn, value=client) {
  const child = h(function Probe(){ fn(); return null; });
  renderToString(h(q.QueryClientProvider,{client:value},child));
}
const opts = {queryKey:["demo"],queryFn:()=>1,initialPageParam:0,getNextPageParam:()=>undefined};
for (const hook of [q.useQuery,q.useInfiniteQuery]) {
  render(()=>hook(opts));
  assert.throws(()=>render(()=>hook(["demo"])),/Bad argument type/);
}
render(()=>assert.equal(q.useQueryClient(),client));
assert.throws(()=>render(()=>q.useQueryClient(),null),/No QueryClient/);
for (const hook of [q.useQueries,q.useSuspenseQueries]) {
  render(()=>assert.deepEqual(hook({queries:[]}),[]));
  assert.throws(()=>render(()=>hook({queries:{}})),/map/);
  assert.throws(()=>render(()=>hook()),/Bad argument type|undefined/);
}
assert.equal(q.hashQueryKey,undefined);
assert.equal(q.hashKey(opts.queryKey),'["demo"]');
for (const enabled of [false,()=>true]) new q.QueryObserver(client,{...opts,enabled}).destroy();
assert.throws(()=>new q.QueryObserver(client,{...opts,enabled:1}),/enabled/);
// The legacy positional mutation function is ignored until execution.
(async()=>{
  const fn = async()=>42;
  let mutation;
  render(()=>{ mutation=q.useMutation(fn); });
  await assert.rejects(mutation.mutateAsync(),/No mutationFn/);
  render(()=>{ mutation=q.useMutation({mutationFn:fn}); });
  assert.equal(await mutation.mutateAsync(),42);
  console.log("TQ-QUERY-001,TQ-QUERY-002,TQ-QUERY-007,TQ-QUERY-009,TQ-QUERY-011,TQ-QUERY-012 verified");
})();
