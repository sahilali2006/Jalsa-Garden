
import {T} from "@/components/Preferences";
import {pictures, type Picture} from "@/lib/content";
import type {CSSProperties} from "react";
export function Photo({name,className="",style={}}:{name:Picture,className?:string,style?:CSSProperties}) {
  const {label}=pictures[name];
  return <div role="img" aria-label={label} className={"photo "+className}
    style={{aspectRatio:"16 / 9",backgroundImage:"url(/images/"+name+".webp)",backgroundSize:"cover",backgroundPosition:"center",...style}}/>;
}
export function Ornament(){return <div className="ornament" aria-hidden="true"><span/>✿<span/></div>}
export function SectionTitle({eyebrow,title,description}:{eyebrow?:string,title:string,description?:string}){return <div className="section-title">{eyebrow&&<p className="eyebrow"><T>{eyebrow}</T></p>}<h2><T>{title}</T></h2><Ornament/>{description&&<p><T>{description}</T></p>}</div>}
