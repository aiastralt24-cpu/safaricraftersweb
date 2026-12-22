import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {expeditions} from "@/lib/data";
import {ExpeditionEnquiry} from "@/components/ExpeditionEnquiry";
import {JsonLd} from "@/components/JsonLd";
import {breadcrumbSchema} from "@/lib/structured-data";
import {ahmedabadSession as seminar,formatFee,workshopSessions} from "./sessions";
import {workshopAvailability} from "@/lib/workshop-checkout";
import Booking from "./Booking";
import "./workshop.css";

const description=`Join ${seminar.instructor} in ${seminar.city} on ${seminar.dates} for a two-day photography seminar covering exposure, focus and composition. ${formatFee(seminar.price)}.`;

export const metadata:Metadata={
  title:`Photography Workshop in ${seminar.city} | ${seminar.dates}`,
  description,
  alternates:{canonical:"/photography-workshop"},
  openGraph:{title:`Photography seminar with ${seminar.instructor} in ${seminar.city}`,description,url:"/photography-workshop"}
};

const curriculum=[
  {title:"Understanding digital photography",body:"See how digital images are made, and what the camera captures.",topics:["Digital photography essentials","DSLR and mirrorless systems","Image resolution and file types","Camera formats and sensor sizes"]},
  {title:"Cameras, lenses & accessories",body:"Understand the tools you use and how they influence the image.",topics:["Camera systems and their features","Lens types and focal length","Perspective and field of view","Useful camera accessories"]},
  {title:"The science of exposure",body:"Learn how the three controls of exposure work together to shape a photograph.",topics:["Aperture, shutter speed and ISO","The exposure triangle","Metering modes and exposure compensation","Camera exposure programmes"]},
  {title:"Focus, sharpness & depth",body:"Explore how focus and movement change the feeling and clarity of an image.",topics:["Autofocus and manual focus","Focus modes and focus areas","Depth of field","Sharpness, blur and motion"]},
  {title:"The art of composition",body:"Make intentional visual choices that guide the viewer through a photograph.",topics:["Framing and perspective","Balance, lines, patterns and shapes","Working with elements inside the frame","Developing visual awareness"]},
  {title:"Beyond the camera",body:"Understand the place of editing in a thoughtful digital photography workflow.",topics:["The role of post processing","A considered editing process","Building a consistent image workflow"]}
];

const faqs=[
  ["Is this suitable for beginners?","Yes. The workshop starts with foundational concepts and builds progressively. You do not need prior photography experience."],
  ["Can experienced photographers attend?","Yes. Revisiting the fundamentals can help strengthen understanding and reveal gaps, whatever your experience level."],
  ["Should I bring my own camera?","We recommend bringing a DSLR or mirrorless camera with its battery and memory card. If you do not own one, ask us about rental options."],
  ["Is the workshop theoretical or practical?","It combines explanations, camera demonstrations, photographic examples and discussion. The emphasis is on connecting camera decisions to the images they create."],
  ["Where and when is the seminar?",`Join ${seminar.instructor} in ${seminar.city} on ${seminar.dates}. ${seminar.venue ?? "The exact venue will be announced soon."}`],
  ["How much does it cost?",`The fee is ${formatFee(seminar.price)} for both days. Contact us for cancellation terms before booking.`],
];

const heroImage=expeditions.find(item=>item.slug.includes("kanha"))?.image??expeditions[0].image;

export default async function PhotographyWorkshopPage(){
 const sessions=await Promise.all(workshopSessions.map(async session=>({
   session,
   status:await workshopAvailability(session).then(result=>result.status).catch(()=>"unavailable" as const)
 })));
 const open=sessions.some(item=>item.status==="open");
 return <main className="photography-workshop">
  <JsonLd data={breadcrumbSchema([{name:"Home",path:"/"},{name:"Photography Workshop",path:"/photography-workshop"}])}/>
  <section className="workshop-hero">
   <div className="workshop-hero-inner">
    <p className="workshop-eyebrow">Crafters Class by Safari Crafters</p>
    <h1>Fundamentals<br/><em>of Photography</em></h1>
    <p className="workshop-event">{seminar.city} · {seminar.dates}</p>
    <p className="workshop-hero-copy">Join <strong>{seminar.instructor}</strong> for a two-day photography seminar. Learn how to control exposure, choose where to focus and compose a stronger photograph.</p>
    <p className="workshop-fee">{formatFee(seminar.price)}</p>
    <div className="workshop-hero-actions">
     <a className="workshop-button" href="#upcoming">{open?"Book your seat":"Seminar details"} <ArrowRight size={17}/></a>
     <a className="workshop-secondary-link" href="#enquire">{open?"Ask a question":"Register your interest"}</a>
    </div>
   </div>
   <div className="workshop-hero-visual"><Image className="workshop-hero-image" src={heroImage.src} alt={heroImage.alt} fill priority sizes="(max-width: 760px) 100vw, 48vw"/></div>
  </section>

  <section className="workshop-learning" id="approach">
   <div className="workshop-learning-inner">
    <div className="workshop-approach-grid">
     <div className="workshop-approach-title"><p className="workshop-eyebrow">The approach</p><h2>More than operating a camera.</h2></div>
     <div className="workshop-approach-copy"><p className="workshop-lede">Understand why a setting works, and when to use it.</p><p>Connect the technical foundations of photography with the creative choices behind a photograph. Build understanding you can use, rather than memorising isolated camera tips.</p></div>
    </div>
    <div className="workshop-audience">
     <header><p className="workshop-eyebrow">Who it’s for</p><h2>Curiosity matters more than experience.</h2></header>
     <div className="workshop-audience-cards"><article><span>New to photography</span><p>Build a clear foundation instead of piecing together tips and settings on your own.</p></article><article><span>Ready to go deeper</span><p>Revisit the fundamentals, find gaps in your knowledge and strengthen how you make photographs.</p></article></div>
    </div>
    <div className="workshop-curriculum-block" id="curriculum">
     <header className="workshop-curriculum-heading"><div><p className="workshop-eyebrow">What you’ll learn</p><h2>Six connected subjects.</h2></div><p>Explore the details at your own pace.</p></header>
     <div className="workshop-curriculum-list">{curriculum.map(item=><article key={item.title}><details><summary><span>{item.title}</span><span className="workshop-curriculum-toggle" aria-hidden="true">+</span></summary><p>{item.body}</p><ul>{item.topics.map(topic=><li key={topic}>{topic}</li>)}</ul></details></article>)}</div>
    </div>
   </div>
  </section>

  <section className="workshop-photographs"><div className="workshop-photo-frame"><Image src={heroImage.src} alt="Tiger in the forest, an example of wildlife photography" fill sizes="(max-width: 760px) 100vw, 55vw"/></div><div className="workshop-photo-copy"><p className="workshop-eyebrow">A more connected way to learn</p><h2>Learn through photographs.</h2><p>Use real images to see how shutter speed, aperture, focal length and composition shape the final photograph. Learn the why behind each choice, discuss it with mentors and leave with a stronger foundation for making your own decisions.</p><div className="workshop-teaching-points"><span>Real photographs</span><span>Questions welcome</span><span>Learn the why</span></div></div></section>

  <section className="workshop-sessions" id="upcoming">
   <header><div><p className="workshop-eyebrow">Upcoming workshops</p><h2>Fundamentals of Photography</h2></div></header>
   {sessions.map(({session,status})=>{
    return <article className="workshop-session-card" key={session.id}>
     <div className="workshop-session-date"><span>{session.city}</span><strong>{session.dates}</strong></div>
     <div className="workshop-session-info">
      <p className="workshop-eyebrow">Two-day photography seminar · {session.capacity} seats</p>
      <h3>With {session.instructor}</h3>
      <p>{session.venue ?? "Venue to be announced"}</p>
      {status!=="open" && <p>{formatFee(session.price)} for both days</p>}
     </div>
     {status==="open"?<Booking session={session}/>:<div>
      {status==="sold-out" && <p>Sold out</p>}
      <a className="workshop-button" href="#enquire">Register your interest <ArrowRight size={17}/></a>
     </div>}
    </article>
   })}
  </section>

  <section className="workshop-faq"><div className="workshop-faq-heading"><p className="workshop-eyebrow">Good to know</p><h2>Common<br/>questions.</h2><p>Need more detail? Send us a note.</p><Link href="#enquire">Ask a question <ArrowRight size={16}/></Link></div><div className="workshop-faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>

  <div id="enquire" className="workshop-enquiry"><ExpeditionEnquiry title={`Fundamentals of Photography · ${seminar.city}`} departure={seminar.dates} slug="fundamentals-of-photography" mentor={seminar.instructor} region={seminar.city} kind="workshop"/></div>
 </main>;
}
