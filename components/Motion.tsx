"use client";
import {motion,useReducedMotion} from "framer-motion";
import type {ReactNode} from "react";
export function Reveal({children,className="",delay=0}:{children:ReactNode,className?:string,delay?:number}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{y:22}} whileInView={{y:0}} viewport={{once:true,amount:0.09}} transition={{duration:0.55,delay,ease:"easeOut"}}>{children}</motion.div>}
export function HeroMotion({children,className="",delay=0}:{children:ReactNode,className?:string,delay?:number}){const reduce=useReducedMotion();return <motion.div initial={reduce?false:{y:16}} animate={{y:0}} transition={{duration:0.7,delay}} className={className}>{children}</motion.div>}
