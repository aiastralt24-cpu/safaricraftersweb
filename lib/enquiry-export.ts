import type { EnquiryRecord } from "./enquiries";

const fields = {
  name: "Name", email: "Email", phone: "Phone", city: "City",
  contactPreference: "Preferred contact", region: "Region", sourceLabel: "Journey",
  sourceType: "Source type", expeditionSlug: "Expedition", departure: "Departure",
  months: "Months", year: "Year", flexibility: "Flexibility", nights: "Nights",
  travellers: "Travellers", types: "Journey styles", experiences: "Interests",
  occasion: "Occasion", accommodation: "Accommodation", investment: "Investment",
  notes: "Notes", consent: "Consent",
};

function row(values: unknown[]) {
  return values.map(value => {
    const text = Array.isArray(value) ? value.join(", ") : String(value ?? "");
    // Keep guest input from being evaluated as spreadsheet formulas.
    const safe = /^\s*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + safe.replaceAll('"', '""') + '"';
  }).join(",") + "\r\n";
}

export async function* leadCsv(fetchPage: (path: string) => Promise<Response>) {
  const query = new URLSearchParams({
    select: "id,enquiry_id,created_at,status,specialist,source,payload",
    order: "id.desc", limit: "250",
  });
  let header = "\uFEFF" + row(["Reference", "Received (ISO 8601)", "Status", "Specialist", "Source", ...Object.values(fields)]);
  let cursor = Infinity;
  while (true) {
    const result = await fetchPage(`safari_enquiries?${query}`);
    if (!result.ok) throw new Error("Could not load leads");
    const records: EnquiryRecord[] = await result.json();
    if (!records.length) {
      if (header) yield header;
      return;
    }
    const last = records[records.length - 1].id;
    if (!Number.isSafeInteger(last) || last >= cursor) throw new Error("Invalid lead cursor");
    cursor = last;
    query.set("id", `lt.${cursor}`);
    yield header + records.map(record => row([
      record.enquiry_id, record.created_at, record.status, record.specialist, record.source,
      ...Object.keys(fields).map(key => record.payload[key]),
    ])).join("");
    header = "";
  }
}
