"use client";
import {T} from "@/components/Preferences";

import {AnimatePresence,motion,useReducedMotion} from "framer-motion";
import {usePreferences} from "./Preferences";
import {Sun,Moon,House,Landmark,Images,CalendarDays,Menu,X,Phone,MapPin,ArrowUpRight} from "lucide-react";
import Logo from "./Logo";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useLayoutEffect,useRef,useState} from "react";
import {nav,venue} from "@/lib/content";
const tabs = [
  {href:"/", label:"Home", Icon:House},
  {href:"/venue", label:"Venue", Icon:Landmark},
  {href:"/gallery", label:"Gallery", Icon:Images},
  {href:"/events", label:"Events", Icon:CalendarDays},
  {href:"/contact", label:"Contact", Icon:Phone},
];

export default function Header(){
  const {hi,dark,toggleLanguage,toggleTheme}=usePreferences();
  const pathname=usePathname(),[open,setOpen]=useState(false),reduce=useReducedMotion(),trigger=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null);
  useLayoutEffect(()=>{
    if (!window.location.hash) window.scrollTo({top:0,behavior:"instant"});
    setOpen(false);
  },[pathname]);

  // Clicking the current page again does not change usePathname.
  useEffect(()=>{
    function resetCurrentPage(event:MouseEvent){
      if(event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link=event.target instanceof Element ? event.target.closest("a") : null;
      if(link && link.origin===location.origin && link.pathname===pathname && !link.hash && !link.target){
        window.scrollTo({top:0,behavior:"instant"});
      }
    }
    document.addEventListener("click",resetCurrentPage,true);
    return ()=>document.removeEventListener("click",resetCurrentPage,true);
  },[pathname]);
  useEffect(()=>{if(!open)return;close.current?.focus();const previous=document.body.style.overflow;document.body.style.overflow="hidden";const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus()} if(e.key==="Tab"){const panel=document.getElementById("mobile-menu");const elements=panel?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");if(!elements?.length)return;const first=elements[0],last=elements[elements.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};window.addEventListener("keydown",key);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",key)}},[open]);
  const dismiss=()=>{setOpen(false);trigger.current?.focus()};
  return <><header className="header"><div className="container nav-inner">
    
    <Link href="/" aria-label="Jalsa Garden home" className="brand"><Logo/></Link><nav aria-label="Main navigation" className="desktop-nav">{nav.map(item=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined} className={pathname===item.href?"active":""}><T>{item.label}</T></Link>)}</nav>
    <div className="nav-actions">
      <button className="phone-pref" onClick={toggleTheme} aria-label={hi?"डार्क मोड":"Dark mode"} aria-pressed={dark}>{dark?<Sun size={22}/>:<Moon size={22}/>}</button>
      <button className="phone-pref language-toggle" onClick={toggleLanguage} lang={hi?"en":"hi"} aria-label={hi?"Switch to English":"हिंदी में देखें"}>{hi?"EN":"हिंदी"}</button>
      <Link href="/contact?purpose=visit" className="btn primary nav-cta"><T>Book a Visit</T> <ArrowUpRight size={16}/></Link>
    </div>
    <button ref={trigger} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(true)} className="menu-toggle"><Menu size={29}/></button>
    
  </div></header>
  <nav className="bottom-nav" aria-label="Quick navigation">
    {tabs.map(({href,label,Icon})=>(
      <Link key={href} href={href} aria-current={pathname===href?"page":undefined}>
        <Icon size={23} strokeWidth={pathname===href?2.4:1.7} aria-hidden="true"/>
        <T>{label}</T>
      </Link>
    ))}
  </nav>
  <AnimatePresence>{open&&<><motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={dismiss}/><motion.aside id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" className="drawer" initial={{x:reduce?0:"-100%"}} animate={{x:0}} exit={{x:reduce?0:"-100%"}} transition={{duration:reduce?0:0.28,ease:"easeOut"}}><div className="drawer-head"><Logo/><button ref={close} onClick={dismiss} className="icon-btn" aria-label="Close menu"><X/></button></div><nav aria-label="Mobile navigation">{nav.map(item=><Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className={pathname===item.href?"active":""}><T>{item.label}</T><ArrowUpRight size={17}/></Link>)}</nav><div className="drawer-bottom"><Link href="/contact?purpose=visit" onClick={()=>setOpen(false)} className="btn primary"><T>Book a Visit</T></Link><a href={"tel:"+venue.tel}><Phone size={16}/>{venue.phone}</a><a href={venue.maps} target="_blank" rel="noreferrer"><MapPin size={16}/> <T>Get directions</T></a></div></motion.aside></>}</AnimatePresence></>;
}
