
import {T} from "@/components/Preferences";
import {Instagram,Facebook,Send,ChevronRight,ArrowRight,Phone,MapPin} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Logo from "./Logo";
import Link from "next/link";
import {venue,nav} from "@/lib/content";
export function CTA(){return <section className="container"><div className="cta-band"><div><p className="eyebrow"><T>Your celebration starts here</T></p><h2><T>Let’s make your day unforgettable.</T></h2><p><T>Book a visit and picture your special moments at Jalsa Garden.</T></p></div><Link href="/contact?purpose=visit" className="btn gold"><T>Book a Visit</T> <ArrowRight size={18}/></Link></div></section>}

function SocialLinks(){
  const location=encodeURIComponent(venue.maps);
  const links=[
    {label:"Instagram",href:"https://www.instagram.com/jalsagardan/",Icon:Instagram},
    {label:"WhatsApp",href:"https://wa.me/"+venue.whatsapp,Icon:WhatsAppIcon},
    {label:"Share location on Facebook",href:"https://www.facebook.com/sharer/sharer.php?u="+location,Icon:Facebook},
    {label:"Share location on Telegram",href:"https://t.me/share/url?url="+location+"&text=Jalsa%20Garden%2C%20Ghazipur",Icon:Send},
  ];
  return <div className="footer-socials">
    {links.map(({label,href,Icon})=>(
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}>
        <Icon size={19} aria-hidden="true"/>
        <span className="sr-only"><T>{label}</T></span>
      </a>
    ))}
  </div>;
}


export default function Footer(){
  return <footer className="footer">
    <div className="footer-divider" aria-hidden="true">
      <svg viewBox="0 0 80 40" width="64" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M40 35Q20 21 40 3Q60 21 40 35ZM40 35Q20 35 14 11Q31 13 40 35Q49 13 66 11Q60 35 40 35Z"/>
        <path d="M40 35Q16 40 4 23Q14 21 22 26M40 35Q64 40 76 23Q66 21 58 26M40 35V15"/>
      </svg>
    </div>
    <div className="container footer-grid">
      <div className="footer-brand">
        <Link href="/"><Logo/></Link>
        <p><T>A beautiful destination for weddings, receptions and life?s most memorable celebrations in Ghazipur.</T></p>
        <SocialLinks/>
      </div>
      <nav aria-label="Footer">
        <h3><T>Explore</T></h3>
        <div className="footer-links">{nav.map(n=>
          <Link key={n.href} href={n.href}><ChevronRight size={14}/><T>{n.label}</T></Link>
        )}</div>
      </nav>
      <div className="footer-contact">
        <h3><T>Visit us</T></h3>
        <a href={venue.maps} target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={18}/></span><span><T>{venue.address}</T></span></a>
        <a href={"tel:"+venue.tel}><span className="contact-icon"><Phone size={18}/></span>{venue.phone}</a>
        <a href={"https://wa.me/"+venue.whatsapp} target="_blank" rel="noreferrer"><span className="contact-icon"><WhatsAppIcon size={18}/></span><T>WhatsApp enquiry</T></a>
      </div>
    </div>
    <div className="container footer-bottom">{new Date().getFullYear()} <T>Jalsa Garden. All rights reserved.</T></div>
  </footer>
}
