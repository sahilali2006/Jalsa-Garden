
import {T} from "@/components/Preferences";
import Link from "next/link";
import {ArrowRight,Leaf,Users,BedDouble,Car,Flower2,Utensils,Music2,Wine,MapPin,ChevronDown} from "lucide-react";
import {events,facilities,faqs,venue,pictures,type Picture} from "@/lib/content";
import {Photo,Ornament,SectionTitle} from "./Visuals";
import {Reveal} from "./Motion";
const icons={leaf:Leaf,users:Users,bed:BedDouble,car:Car,flower:Flower2,utensils:Utensils,music:Music2,glass:Wine};
export function PageHero({title,description,crumb,photo}:{title:string,description:string,crumb:string,photo:Picture}){return <section className="page-hero" style={{backgroundImage:"url(/images/"+photo+".webp)"}}><div className="container"><div className="breadcrumbs"><Link href="/"><T>Home</T></Link><span>/</span><T>{crumb}</T></div><Reveal><h1><T>{title}</T></h1><Ornament/><p><T>{description}</T></p></Reveal></div></section>}
export function EventCards({all=false}:{all?:boolean}){return <div className="event-grid">{(all?events:events.slice(0,3)).map((event,i)=><Reveal key={event.title} delay={(i%3)*.08} className="event-card"><Photo name={event.image}/><div className="event-copy"><h3><T>{event.title}</T></h3><p><T>{event.description}</T></p>{all&&<p><T>{event.details}</T></p>}<Link href={"/contact?event="+encodeURIComponent(event.title)} className="text-link"><T>Plan this event</T> <ArrowRight size={16}/></Link></div></Reveal>)}</div>}
export function FacilityCards({compact=false}:{compact?:boolean}){return <div className={"facility-grid "+(compact?"compact":"")}>{(compact?facilities.slice(0,4):facilities).map((f,i)=>{const Icon=icons[f.icon];return <Reveal className="facility-card" key={f.title} delay={(i%4)*.05}><Icon size={30} strokeWidth={1.45}/><h3><T>{f.title}</T></h3>{!compact&&<p><T>{f.detail}</T></p>}</Reveal>})}</div>}
export function Snapshot(){return <div className="stats"><div><Users/><strong>1,500</strong><span><T>Floating guests*</T></span></div><div><BedDouble/><strong>6–8</strong><span><T>Rooms reported*</T></span></div><div><Car/><strong>50+</strong><span><T>Car parking*</T></span></div></div>}
export function RealVenue({name}:{name:Picture}){
  return <figure className="real-venue">
    <img src={"/images/"+name+".webp"} alt={pictures[name].label} loading="lazy"/>
    <figcaption><T>{pictures[name].label}</T></figcaption>
  </figure>
}
export function FAQ(){return <section className="section container"><SectionTitle title="Frequently asked questions" description="Helpful details before planning your celebration."/><div className="faq">{faqs.map(([q,a])=><details key={q}><summary><T>{q}</T><ChevronDown size={18}/></summary><p><T>{a}</T></p></details>)}</div></section>}
export function Location(){return <div className="location-card"><MapPin size={32}/><h3><T>Visit Jalsa Garden</T></h3><p><T>{venue.address}</T></p><a className="btn outline" href={venue.maps} target="_blank" rel="noreferrer"><T>Open Google Maps</T> <ArrowRight size={17}/></a></div>}
