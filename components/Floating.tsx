"use client";
import {Phone,ArrowUp} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {useEffect,useState} from "react";
import {venue} from "@/lib/content";
export default function Floating(){const[visible,setVisible]=useState(false);useEffect(()=>{const onScroll=()=>setVisible(window.scrollY>500);window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll)},[]);return <div className="floating">{visible&&<button className="float-top" aria-label="Scroll to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}><ArrowUp size={20}/></button>}<a className="float-phone" href={"tel:"+venue.tel} aria-label="Call Jalsa Garden"><Phone size={20}/></a><a className="float-wa" href={"https://wa.me/"+venue.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp Jalsa Garden"><WhatsAppIcon size={22}/></a></div>}
