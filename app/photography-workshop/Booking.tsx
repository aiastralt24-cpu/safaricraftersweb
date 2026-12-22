"use client";

import {useState} from "react";
import {ArrowRight} from "lucide-react";
import {formatFee,type WorkshopSession} from "./sessions";

export default function Booking({session}:{session:WorkshopSession}) {
  const [quantity,setQuantity]=useState(1);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function checkout(){
    setBusy(true);
    setError("");
    try {
      const response=await fetch("/api/shopify/workshop",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({session:session.id,quantity})
      });
      const result=await response.json();
      if(!response.ok || !result.checkoutUrl){
        setError(result.error || "Checkout unavailable. Please enquire below.");
        setBusy(false);
        return;
      }
      window.location.assign(result.checkoutUrl);
    } catch {
      setError("Couldn’t open checkout. Please try again.");
      setBusy(false);
    }
  }
  return <div className="workshop-booking">
    <label>Seats <select disabled={busy} value={quantity} onChange={event=>{setQuantity(Number(event.target.value));setError("");}}>
      {Array.from({length:session.capacity},(_,index)=><option key={index}>{index+1}</option>)}
    </select></label>
    <output aria-live="polite">{formatFee(quantity*session.price)}</output>
    <button type="button" className="workshop-button" disabled={busy} onClick={checkout}>
      {busy?"Checking seats…":"Pay with Shopify"} <ArrowRight size={17}/>
    </button>
    {error && <p role="alert">{error} <a href="#enquire">Contact us</a></p>}
  </div>;
}
