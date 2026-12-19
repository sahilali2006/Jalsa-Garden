"use client";
import {createContext, useContext, useEffect, useState, type ReactNode} from "react";
import hindi from "@/lib/hindi.json";

const Preferences = createContext({
  hi:false, dark:false, toggleLanguage:()=>{}, toggleTheme:()=>{}
});

export function PreferenceProvider({children}:{children:ReactNode}){
  const [hi,setHi]=useState(false);
  const [dark,setDark]=useState(false);
  useEffect(()=>{
    try {
      setHi(localStorage.getItem("jalsa-language")==="hi");
      setDark(localStorage.getItem("jalsa-theme")==="dark");
    } catch { /* Storage may be disabled. */ }
  },[]);
  useEffect(()=>{
    document.documentElement.lang=hi?"hi":"en";
    document.documentElement.dataset.theme=dark?"dark":"light";
  },[hi,dark]);
  function toggleLanguage(){
    setHi(!hi);
    try {localStorage.setItem("jalsa-language",hi?"en":"hi")} catch {}
  }
  function toggleTheme(){
    setDark(!dark);
    try {localStorage.setItem("jalsa-theme",dark?"light":"dark")} catch {}
  }
  return <Preferences.Provider value={{hi,dark,toggleLanguage,toggleTheme}}>{children}</Preferences.Provider>;
}

export function usePreferences(){return useContext(Preferences)}

export function T({children}:{children:string}){
  const {hi}=usePreferences();
  return hi ? (hindi as Record<string,string>)[children] ?? children : children;
}
