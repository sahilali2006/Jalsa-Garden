
import {T} from "@/components/Preferences";
import type {Metadata} from "next";
import {PageHero,EventCards} from "@/components/Sections";
import {CTA} from "@/components/Footer";
export const metadata:Metadata={title:"Weddings & Events"};
export default function Events(){return <><PageHero photo="swing" crumb="Events" title="Celebrate in your own style" description="Find the perfect setting for your wedding, reception or family celebration."/><section className="section container"><EventCards all/><p className="note center"><T>These photos show past arrangements at Jalsa Garden. Ask the team about flowers, lighting and seating for your date.</T></p></section><CTA/></>}
