
import {T} from "@/components/Preferences";
import type {Metadata} from "next";
import {PageHero,RealVenue} from "@/components/Sections";
import Gallery from "@/components/Gallery";
import {SectionTitle} from "@/components/Visuals";
import {CTA} from "@/components/Footer";
export const metadata:Metadata={title:"Gallery"};
export default function GalleryPage(){return <><PageHero photo="aisle" crumb="Gallery" title="Inside Jalsa Garden" description="Follow the red carpet into the hall, then step outside to see the garden lights."/><section className="section container"><Gallery/><p className="note center"><T>Select a photo to see the full view.</T></p></section><section className="section venue-section"><div className="container real-gallery"><SectionTitle title="Finding the entrance" description="Look for the Jalsa Garden sign above the entrance in Baberi, Miranpur."/><RealVenue name="daylight"/></div></section><CTA/></>}
