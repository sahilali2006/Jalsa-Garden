
import {T} from "@/components/Preferences";
import type {Metadata} from "next";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {PageHero,Snapshot,FacilityCards,RealVenue,FAQ,Location} from "@/components/Sections";
import {SectionTitle,Photo} from "@/components/Visuals";
import {venue} from "@/lib/content";
import {CTA} from "@/components/Footer";
export const metadata:Metadata={title:"Venue & Facilities"};
export default function Venue(){return <><PageHero photo="lawn-night" crumb="Venue" title="Explore our venue" description="Discover the spaces, facilities and flexibility for your wedding or event."/><section className="section container split"><div><Photo name="hall" className="rounded"/><p className="note"><T>The banquet hall with rows of seating and a central red carpet.</T></p></div><div><h2><T>The banquet hall and lawn</T></h2><p><T>The hall has a central aisle and a separate lounge area. Outside, guests can gather on the lawn beside the illuminated building.</T></p><p><T>Arrange a walkthrough to check lawn layout, parking, rooms and services based on your requirements.</T></p><Link href="/contact?purpose=visit" className="btn primary"><T>Book a Venue Tour</T> <ArrowRight size={18}/></Link></div></section><div className="container"><Snapshot/><p className="note center"><T>*Reported numbers, subject to venue confirmation.</T></p></div><section className="section container"><SectionTitle title="Facilities & amenities"/><FacilityCards/></section><div className="container center"><p className="note"><T>Source listings:</T> {venue.sources.map(s=><a key={s.name} href={s.url} target="_blank" rel="noreferrer">{s.name} · </a>)}</p></div><section className="section container split"><RealVenue name="swing"/><Location/></section><FAQ/><CTA/></>}
