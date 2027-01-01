const assert = require("node:assert/strict");
const {createElement:h} = require("react");
const {renderToString} = require("react-dom/server");
const r = require("@tanstack/react-router");
const root = r.createRootRoute();
for (const options of [{path:"/"},{id:"layout"}]) {
  assert.throws(()=>r.createRoute(options).init({originalIndex:0}),/parent/i);
}
assert.throws(()=>r.createRoute({path:"/",id:"home"}),/both/);
for (const Provider of [r.RouterProvider,r.RouterContextProvider]) {
  assert.throws(()=>renderToString(h(Provider)),TypeError);
}
assert.throws(()=>r.redirect(),TypeError);
assert.equal(r.redirect({to:"/"}).status,307);
assert.throws(()=>r.createRouter(),TypeError);
// Omitting the options creates another root, not a child route.
assert.equal(r.createRoute().isRoot,true);
const home = r.createRoute({path:"/",getParentRoute:()=>root});
assert.equal(home.isRoot,false);
const routeTree = root.addChildren([home]);
const create = opts=>r.createRouter({routeTree,history:r.createMemoryHistory({initialEntries:["/?a=1"]}),...opts});
for (const key of ["parseSearch","stringifySearch"]) {
  assert.throws(()=>create({[key]:true}),TypeError);
}
(async()=>{
  const router = create({});
  await router.load();
  assert.equal(router.state.location.search.a,1);
  renderToString(h(r.RouterProvider,{router}));
  for (const hook of [r.useSearch,r.useParams,r.useLoaderData,r.useLoaderDeps]) {
    const render = opts=>renderToString(h(r.RouterContextProvider,{router},h(function Probe(){ hook(opts); return null; })));
    render({from:home.id});
    assert.throws(()=>render(),TypeError);
  }
  console.log("TQ-ROUTER-001,TQ-ROUTER-002,TQ-ROUTER-003,TQ-ROUTER-005,TQ-ROUTER-008,TQ-ROUTER-010,TQ-ROUTER-011,TQ-ROUTER-018,TQ-ROUTER-020 verified");
})();
