export const venue = {
  name: "Jalsa Garden", phone: "+91 79056 09126", tel: "+917905609126",
  whatsapp: "917905609126", address: "Baberi, Miranpur 233002, Ghazipur",
  maps: "https://www.google.com/maps/search/?api=1&query=Jalsa+Garden+Baberi+Miranpur+Sakka+Ghazipur",
  capacity: "1,000 seated / 1,500 floating",
  sources: [
    { name: "Mandap", url: "https://www.mandap.com/ghazipur/jalsa-garden-in-ghazipur" },
    { name: "WeddingBazaar", url: "https://www.weddingbazaar.com/wedding-venues/ghazipur/jalsa-garden" },
    { name: "WedMeGood", url: "https://www.wedmegood.com/wedding-venues/Jalsa-Garden-25004844" },
    { name: "Justdial", url: "https://www.justdial.com/Ghazipur/Jalsa-Garden-Lanka/9999PX548-X548-230827111539-F2K4_BZDET" }
  ]
};
export const nav = [{label:"Home",href:"/"},{label:"About",href:"/about"},{label:"Venue",href:"/venue"},{label:"Events",href:"/events"},{label:"Gallery",href:"/gallery"},{label:"Contact",href:"/contact"}];
export const pictures = {
  "entrance": {label:"Main entrance at night", category:"Entrance"},
  "floral-stage": {label:"Floral wedding stage", category:"Décor"},
  "swing": {label:"Garden lawn and swing", category:"Garden"},
  "hall": {label:"Banquet hall seating", category:"Indoors"},
  "aisle": {label:"Flower-lined wedding aisle", category:"Décor"},
  "floral-gate": {label:"Floral welcome gate", category:"Entrance"},
  "lounge": {label:"Guest lounge", category:"Indoors"},
  "lawn-night": {label:"Garden lights at dusk", category:"Garden"},
  "daylight": {label:"Entrance in daylight", category:"Entrance"},
} as const;
export type Picture = keyof typeof pictures;
export const events = [
  {title:"Wedding Ceremonies",image:"floral-stage",description:"Walk down the flower-lined aisle to a stage framed by white arches and garlands.",details:"Plan a beautiful mandap, processional entry, guest seating and sacred ceremony setup."},
  {title:"Receptions & Celebrations",image:"lawn-night",description:"Welcome guests on the lawn as strings of lights illuminate the arched façade.",details:"Discuss guest arrival, stage, buffet, DJ and seating layout with the venue team."},
  {title:"Wedding Décor & Setups",image:"aisle",description:"Pair a floral entrance with globe lights and colourful roses along the aisle.",details:"Coordinate your preferred outside decorator, florist and lighting vendor with the venue."},
  {title:"Haldi & Mehndi",image:"floral-gate",description:"Frame your family photos with bright flowers, golden arches and red drapes.",details:"Ask about smaller event areas, seating and preparation space."},
  {title:"Engagements & Sangeet",image:"hall",description:"Plan your ring ceremony or a family performance in the hall with a central red carpet.",details:"Enquire about sound, stage setup, power and timings."},
  {title:"Private Gatherings",image:"lounge",description:"Meet relatives over tea and catch up on the sofas beside the main seating area.",details:"Share your guest count, programme and catering needs."}
] as const;
export const facilities = [
  {icon:"leaf",title:"Expansive green lawns",detail:"Flexible outdoor space for large ceremonies and receptions."},
  {icon:"users",title:"Up to 1,500 guests",detail:"Approximately 1,000 seated or 1,500 floating."},
  {icon:"bed",title:"6–8 rooms (reported)",detail:"Around six rooms listed, with AC/non-AC and bridal room; confirm availability."},
  {icon:"car",title:"Ample parking",detail:"Reported parking for 50 cars and 100 bikes; no valet listed."},
  {icon:"flower",title:"Flexible décor",detail:"Outside decorators and event setups generally permitted."},
  {icon:"utensils",title:"Catering flexibility",detail:"Outside catering generally permitted; menu and services by arrangement."},
  {icon:"music",title:"Music & DJ",detail:"Outside DJ generally permitted; check timing and sound limits."},
  {icon:"glass",title:"Vendor policies",detail:"Outside alcohol reported permitted, subject to venue approval and applicable rules."}
] as const;
export const faqs = [
  ["How many guests can the venue accommodate?","Reported capacity is around 1,000 seated and 1,500 floating. Ask the venue about your chosen layout."],
  ["Can we bring our own caterer and decorator?","Outside caterers, decorators and DJs are generally listed as allowed. Confirm the current vendor policies directly."],
  ["Are rooms and a bridal room available?","Listings report around six rooms, with some reports of up to eight, including a bridal room. Check room count and AC availability."],
  ["Is parking available?","Reported capacity is around 50 cars and 100 bikes. Valet service is not listed; verify arrangements."],
  ["How can I arrange a venue visit?","Call +91 79056 09126 or send an enquiry using the contact page to request your preferred date and time."]
] as const;
