"use client";

import {createContext, useContext, useEffect, useState, type ReactNode} from "react";
import {usePreferences} from "./Preferences";
import {Ornament} from "./Visuals";

const messages = [
  {
    en:["Welcome to","Jalsa Garden","A beautiful wedding destination in Ghazipur.","Follow the red carpet into the banquet hall, then step out onto the garden lawn."],
    hi:["जलसा गार्डन में","आपका स्वागत है","गाज़ीपुर में आपकी शादी के लिए एक खूबसूरत जगह।","लाल कालीन पर चलते हुए बैंक्वेट हॉल में आएँ और फिर खुले लॉन की सैर करें।"]
  },
  {
    en:["Where your","forever begins.","A flower-lined aisle leads to the stage.","Gather your loved ones at Jalsa Garden, from the first colours of haldi to dinner under the stars."],
    hi:["जहाँ से शुरू हो","सदा का साथ","फूलों से सजे रास्ते से मंच तक आएँ।","हल्दी के रंगों से लेकर तारों के नीचे दावत तक, जलसा गार्डन में अपनों के साथ हर पल मनाएँ।"]
  },
  {
    en:["A splash","of sunshine.","Bring your haldi out into the garden.","Marigolds, music and a little mischief. Save a spot on the lawn for your favourite cousins."],
    hi:["हल्दी के रंग","अपनों के संग","खुले बगीचे में मनाएँ हल्दी की रस्म।","गेंदे के फूल, ढोलक की थाप और थोड़ी शरारत। भाई-बहनों की टोली के लिए लॉन में जगह ज़रूर रखिए।"]
  },
  {
    en:["Under the","evening sky.","A reception beneath twinkling lights.","Share a meal on the lawn, catch up with old friends and stay for one more song."],
    hi:["तारों तले","एक शाम","झिलमिलाती रोशनी में आपका रिसेप्शन।","लॉन में अपनों के साथ दावत का मज़ा लें, पुराने दोस्तों से मिलें और साथ में एक गीत और गाएँ।"]
  }
];

const Rotation = createContext({step:0,paused:false,toggle:()=>{}});

export function HeroRotation({children}:{children:ReactNode}){
  const [step,setStep]=useState(0);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    if(paused) return;
    const timer=window.setInterval(()=>{
      if(!document.hidden) setStep(value=>value+1);
    },2500);
    return ()=>window.clearInterval(timer);
  },[paused]);
  return <Rotation.Provider value={{step,paused,toggle:()=>setPaused(value=>!value)}}>{children}</Rotation.Provider>;
}

export function useHeroRotation(){return useContext(Rotation)}

export function HeroMessages(){
  const {step}=useHeroRotation();
  const {hi}=usePreferences();
  const index=Math.floor(step/3)%messages.length;
  const [first,second,subtitle,description]=messages[index][hi?"hi":"en"];
  return <div key={index} className="hero-message" aria-live="off">
    <h1>{first}<br/>{second}</h1>
    <Ornament/>
    <p className="hero-subtitle">{subtitle}</p>
    <p className="hero-description">{description}</p>
  </div>;
}
