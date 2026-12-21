import test from "node:test";
import assert from "node:assert/strict";
import { leadCsv } from "../lib/enquiry-export.ts";

test("exports every lead once, including pages beyond the inbox limit", async () => {
  const records = Array.from({ length: 513 }, (_, i) => ({
    id: 513 - i, enquiry_id: "SC-" + (513 - i), status: "booked",
    payload: { name: 'Zoë, "Z"', phone: "+919999999999", notes: " =1+2\nnext", months: ["May", "June"] },
  }));
  let csv = "";
  for await (const chunk of leadCsv(async path => {
    const params = new URL(path, "https://example.test").searchParams;
    assert.equal(params.get("order"), "id.desc");
    const cursor = Number(params.get("id")?.slice(3) ?? Infinity);
    return Response.json(records.filter(r => r.id < cursor).slice(0, Number(params.get("limit"))));
  })) csv += chunk;
  assert.deepEqual([...csv.matchAll(/"SC-(\d+)"/g)].map(m => Number(m[1])), records.map(r => r.id));
  assert.equal(csv.split('"Reference"').length, 2);
  assert.ok(csv.includes('"Zoë, ""Z"""'));
  assert.ok(csv.includes('"\'+919999999999"'));
  assert.ok(csv.includes('"\' =1+2\nnext"'));
  assert.ok(csv.includes('"May, June"'));
});

test("empty inbox has column headers and database failures fail the export", async () => {
  const empty = leadCsv(async () => Response.json([]));
  assert.match((await empty.next()).value, /^\uFEFF"Reference".*"Notes"/);
  assert.ok((await empty.next()).done);
  await assert.rejects(leadCsv(async () => new Response(null, {status: 503})).next());
});
