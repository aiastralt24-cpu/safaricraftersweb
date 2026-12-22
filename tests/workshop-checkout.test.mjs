import test from "node:test";
import assert from "node:assert/strict";
import {POST} from "../app/api/shopify/workshop/route.ts";
import {ahmedabadSession as session} from "../app/photography-workshop/sessions.ts";

function request(quantity, id=session.id){
  return POST(new Request("https://example.org/api/shopify/workshop",{
    method:"POST",body:JSON.stringify({session:id,quantity,variantId:"untrusted"})
  }));
}
const seat={id:"seat",availableForSale:true,currentlyNotInStock:false,requiresShipping:false,taxable:true,price:{amount:"8999.00",currencyCode:"INR"}};
function mockStore(t,variant=seat,cartChanges={}){
  return t.mock.method(globalThis,"fetch",async (_,options)=>{
    const {variables}=JSON.parse(options.body);
    if(variables.handle){
      assert.equal(variables.handle,session.productHandle);
      return Response.json({data:{product:variant?{variants:{nodes:[variant]}}:null}});
    }
    assert.equal(variables.input.buyerIdentity.countryCode,"IN");
    const quantity=variables.input.lines[0].quantity;
    assert.deepEqual(variables.input.lines,[{merchandiseId:"seat",quantity}]);
    const cart={checkoutUrl:"https://example.org/checkout",totalQuantity:quantity,
      cost:{totalAmount:{amount:String(quantity*8999),currencyCode:"INR"}},...cartChanges};
    return Response.json({data:{cartCreate:{cart,warnings:[],userErrors:[]}}});
  });
}
test("rejects invalid seat counts and unknown sessions before contacting Shopify",async t=>{
  const store=mockStore(t);
  for(const quantity of [0,-1,1.5,"1",31,null]) assert.equal((await request(quantity)).status,400);
  assert.equal((await request(1,"book")).status,400);
  assert.equal(store.mock.callCount(),0);
});
test("uses Shopify’s seminar variant and validates the total for up to 30 seats",async t=>{
  mockStore(t);
  for(const n of [1,2,30]) assert.deepEqual(await (await request(n)).json(),{checkoutUrl:"https://example.org/checkout"});
});
for(const [name,variant] of Object.entries({
  unpublished:null,soldOut:{...seat,availableForSale:false},backorder:{...seat,currentlyNotInStock:true},
  physical:{...seat,requiresShipping:true},wrongPrice:{...seat,price:{amount:"6000",currencyCode:"INR"}}
})) test(name,async t=>{
  const store=mockStore(t,variant);
  assert.equal((await request(1)).status,409);
  assert.equal(store.mock.callCount(),1);
});
test("rejects reduced quantity and unexpected tax charges",async t=>{
  mockStore(t,seat,{totalQuantity:1});
  assert.equal((await request(2)).status,409);
  t.mock.restoreAll();
  mockStore(t,seat,{cost:{totalAmount:{amount:"9999",currencyCode:"INR"}}});
  assert.equal((await request(1)).status,409);
});
