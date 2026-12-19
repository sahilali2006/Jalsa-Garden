
import {T} from "@/components/Preferences";
import type {Metadata} from "next";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {PageHero,Snapshot,Location,RealVenue} from "@/components/Sections";
import {Photo,SectionTitle} from "@/components/Visuals";
import {Reveal} from "@/components/Motion";
import {CTA} from "@/components/Footer";
export const metadata:Metadata={title:"About"};
export default function About(){return <><PageHero photo="floral-gate" title="Every celebration has a story" description="From the red-carpet entrance to the garden swing, take a look around Jalsa Garden." crumb="About"/><section className="section container split"><Reveal><Photo name="lounge" className="rounded"/></Reveal><Reveal><p className="eyebrow"><T>About Jalsa Garden</T></p><h2><T>A place to bring your people together.</T></h2><p><T>At Jalsa Garden in Baberi, Miranpur 233002, Ghazipur, a red carpet leads guests through golden frames to the hall. Inside, a central aisle runs between rows of seats towards the stage.</T></p><p><T>Choose your preferred décor, catering and event vendors in consultation with the venue team. Visit the property in person to explore layouts and discuss what is included.</T></p><Link className="btn primary" href="/contact?purpose=visit"><T>Arrange a Visit</T> <ArrowRight size={17}/></Link></Reveal></section><section className="venue-section section"><div className="container"><SectionTitle title="At a glance"/><Snapshot/><p className="note center"><T>*Reported figures; confirm current specifications before booking.</T></p></div></section><section className="section container split"><RealVenue name="swing"/><Location/></section><CTA/></>}
