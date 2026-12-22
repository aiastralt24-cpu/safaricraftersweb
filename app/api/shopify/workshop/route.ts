import {workshopSessions} from "../../../photography-workshop/sessions.ts";
import {workshopCheckout} from "../../../../lib/workshop-checkout.ts";

export async function POST(request:Request) {
  const body = await request.json().catch(()=>null);
  const session = workshopSessions.find(item=>item.id===body?.session);
  if (!session || !Number.isInteger(body.quantity) || body.quantity<1 || body.quantity>session.capacity) {
    return Response.json({error:"Invalid session or quantity."},{status:400});
  }
  try {
    const checkoutUrl = await workshopCheckout(session,body.quantity);
    if (checkoutUrl) return Response.json({checkoutUrl});
    return Response.json({error:"We couldn’t confirm that many seats at this price. Try fewer seats or enquire below."},{status:409});
  } catch {
    return Response.json({error:"Shopify is temporarily unavailable. Please try again or enquire below."},{status:503});
  }
}
