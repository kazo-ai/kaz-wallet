"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

export const assets = [
  {symbol:"SOL",name:"Solana",color:"#24252e",mark:"≋",price:145.28,quantity:24.8,change:3.24},
  {symbol:"ETH",name:"Ethereum",color:"#7582b5",mark:"♦",price:2452.8,quantity:2.15,change:-1.26},
  {symbol:"USDC",name:"USD Coin",color:"#496cd6",mark:"$",price:1,quantity:1820,change:0.02},
  {symbol:"BTC",name:"Bitcoin",color:"#dc9a45",mark:"₿",price:68240,quantity:0.025,change:2.05},
] as const;
export type AssetSymbol = typeof assets[number]["symbol"];
export const sampleTotal=assets.reduce((sum,a)=>sum+a.price*a.quantity,0);
export const usd=(value:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(value);

export function Brand({small=false}:{small?:boolean}){
  return <span className={`kaz-brand ${small?"small":""}`}><span className="kaz-mark" aria-hidden="true">{[9,16,24,31,37,31,24,16,9].map((h,i)=><i key={i} style={{height:h}}/>)}</span><span>kaz<span className="brand-dot">.</span></span>{!small&&<span className="brand-label">wallet</span>}</span>;
}
export function TokenIcon({symbol,size="normal"}:{symbol:AssetSymbol,size?:"normal"|"small"|"large"}){
  const a=assets.find(a=>a.symbol===symbol)!;
  return <span className={`token-icon token-${symbol.toLowerCase()} ${size}`} style={{background:a.color}} aria-hidden="true">{a.mark}</span>
}
export function ThemeButton(){
  const {resolvedTheme,setTheme}=useTheme();
  const mounted=useSyncExternalStore(()=>()=>{},()=>true,()=>false);
  return <button className="theme-button" aria-label={mounted&&resolvedTheme==="dark"?"Switch to light theme":"Switch to dark theme"} onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")} title="Change theme">{mounted&&resolvedTheme==="dark"?<Sun size={19}/>:<Moon size={19}/>}</button>
}
export function SiteHeader({inner=false}:{inner?:boolean}){
  const [open,setOpen]=useState(false), [features,setFeatures]=useState(false);
  return <header className={`kaz-header ${inner?"inner-header":""}`}>
    <Link href="/" aria-label="Kaz Wallet home" className="brand-link"><Brand/></Link>
    <nav className={`primary-nav ${open?"mobile-open":""}`} aria-label="Main navigation" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);setFeatures(false)}}}>
      <div className="nav-dropdown" onMouseLeave={()=>setFeatures(false)}>
        <button className="nav-feature" onClick={()=>setFeatures(!features)} aria-expanded={features}>Discover <ChevronDown size={15} className={features?"flipped":""}/></button>
        {features&&<div className="nav-dropdown-menu">
          <Link href="/#story" onClick={()=>{setOpen(false);setFeatures(false)}}>Wallet tour<span>Explore the experience</span></Link>
          <Link href="/wallet?tab=swap" onClick={()=>{setOpen(false);setFeatures(false)}}>Swap lab<span>Try a simulated quote</span></Link>
          <Link href="/wallet?tab=discover" onClick={()=>{setOpen(false);setFeatures(false)}}>Explore tokens<span>Browse sample assets</span></Link>
          <Link href="/keys" onClick={()=>{setOpen(false);setFeatures(false)}}>Key lab<span>Local test accounts</span></Link>
        </div>}
      </div>
      <Link href="/#features" onClick={()=>setOpen(false)}>Features</Link><Link href="/#security" onClick={()=>setOpen(false)}>Security</Link>
      <a href="https://github.com/kazo-ai/kaz-wallet" target="_blank" rel="noreferrer">Source <ArrowUpRight size={13}/></a>
    </nav>
    <div className="head-actions"><ThemeButton/><Link className="kaz-button primary small-button" href={inner?"/":"/wallet"}>{inner?"Home":"Open wallet"}<ArrowUpRight size={16}/></Link><button className="mobile-menu theme-button" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?<X size={22}/>:<Menu size={22}/>}</button></div>
  </header>
}
export function MiniChart({kind="line",className=""}:{kind?:"line"|"bars",className?:string}){
 const bars=[32,36,31,39,48,42,45,62,52,55,48,57,72,60,80,75,88,81,74,96,86,91,97,88,99,92,100,91,94,100];
 return kind==="bars"?<div className={`mini-bars ${className}`} aria-hidden="true">{bars.map((h,i)=><i key={i} style={{height:`${h}%`,animationDelay:`${i*24}ms`}}/>)}</div>:<div className={`mini-chart ${className}`} aria-hidden="true"><svg viewBox="0 0 320 96" preserveAspectRatio="none"><defs><linearGradient id={`chart-${className.replace(/\W/g,"")||"base"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="currentColor" stopOpacity=".26"/><stop offset="100%" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs><path d="M0 75 L12 69 L23 76 L37 60 L48 62 L60 50 L72 59 L83 43 L96 52 L108 35 L120 42 L132 29 L145 44 L159 32 L172 39 L184 19 L197 29 L211 13 L224 24 L236 11 L248 22 L261 10 L274 17 L286 8 L298 14 L310 4 L320 8 V96 H0 Z" fill={`url(#chart-${className.replace(/\W/g,"")||"base"})`}/><path className="chart-stroke" d="M0 75 L12 69 L23 76 L37 60 L48 62 L60 50 L72 59 L83 43 L96 52 L108 35 L120 42 L132 29 L145 44 L159 32 L172 39 L184 19 L197 29 L211 13 L224 24 L236 11 L248 22 L261 10 L274 17 L286 8 L298 14 L310 4 L320 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"/></svg></div>
}
export function DemoPill({text="Demo data"}:{text?:string}){return <span className="demo-pill"><i/>{text}</span>}
export function SiteFooter(){return <footer className="kaz-footer"><div><Link href="/" aria-label="Kaz Wallet home"><Brand/></Link><p>Designed and developed by Kazo.</p></div><div className="footer-links"><Link href="/wallet">Playground</Link><Link href="/keys">Test key lab</Link><a href="https://github.com/kazo-ai/kaz-wallet" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div><p>Educational concept. No real transactions or funds.</p></footer>}
