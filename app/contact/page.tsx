
import {T} from "@/components/Preferences";
import type {Metadata} from "next";
import {Phone,MapPin,CalendarDays} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {PageHero,FAQ} from "@/components/Sections";
import Enquiry from "@/components/Enquiry";
import {venue} from "@/lib/content";
export const metadata:Metadata={title:"Contact & Enquiry"};
export default async function Contact({searchParams}:{searchParams:Promise<{event?:string,date?:string,purpose?:string}>}){const params=await searchParams;return <><PageHero photo="entrance" crumb="Contact" title="Let's plan your celebration" description="Tell us your preferred event date, guest count or venue visit requirements."/><section className="section container contact-grid"><Enquiry initialEvent={params.event} initialDate={params.date} visit={params.purpose==="visit"}/><aside className="contact-info"><h2><T>Get in touch</T></h2><div><MapPin/><h3><T>Find us</T></h3><p><T>{venue.address}</T></p><a href={venue.maps} target="_blank" rel="noreferrer" className="text-link"><T>Open directions</T></a></div><div><Phone/><h3><T>Call the venue</T></h3><a href={"tel:"+venue.tel}>{venue.phone}</a></div><div><WhatsAppIcon/><h3><T>WhatsApp</T></h3><a href={"https://wa.me/"+venue.whatsapp} target="_blank" rel="noreferrer"><T>Start a conversation</T></a></div><div><CalendarDays/><h3><T>Visit by arrangement</T></h3><p><T>Call ahead to confirm when the venue is available for a walkthrough.</T></p></div></aside></section><FAQ/></>}
