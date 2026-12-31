"use client";

import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownLeft, ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, GalleryHorizontalEnd, Globe2, History, LockKeyhole, ShieldCheck, Sparkles, Repeat2, Wallet, Zap, ScanLine, Plus, Compass, ArrowDownUp, Check, KeyRound } from "lucide-react";
import { useRef, useState } from "react";
import { assets, Brand, DemoPill, MiniChart, SiteFooter, SiteHeader, TokenIcon, usd, sampleTotal } from "./kaz-shared";

const easing=[0.22,1,0.36,1] as const;
const chapters=[
  {label:"Overview",title:"Your world, at a glance.",text:"Track a simulated multi-chain portfolio in one space. Explore balances, asset breakdowns and activity without connecting to a network.",href:"/wallet",cta:"View portfolio",tone:"lavender",icon:Wallet},
  {label:"Swap",title:"Make a move.",text:"Explore how a token swap could work. Choose assets, enter an amount and preview a fixed, fictional quote. Nothing is traded.",href:"/wallet?tab=swap",cta:"Try swap preview",tone:"mint",icon:Repeat2},
  {label:"Activity",title:"Every move has a story.",text:"See what a clear transaction history could look like, with sample receives, transfers and swaps organized in one place.",href:"/wallet?tab=activity",cta:"Explore activity",tone:"peach",icon:History},
  {label:"Keys",title:"Understand what you own.",text:"Generate disposable, browser-local test accounts on Solana and Ethereum. Explore recovery and derivation in the separate key lab.",href:"/keys",cta:"Open test key lab",tone:"ink",icon:KeyRound},
] as const;

function PreviewCard({chapter=0}:{chapter?:number}){
  if(chapter===1)return <div className="preview-panel"><div className="preview-header"><span><Repeat2 size={18}/> Swap preview</span><DemoPill/></div><div className="swap-preview"><div className="swap-tile"><small>You pay (sample)</small><strong>2.00</strong><span><TokenIcon symbol="SOL"/> SOL <ChevronRight size={14}/></span></div><div className="switch-icon"><ArrowDownUp size={21}/></div><div className="swap-tile second"><small>You receive (sample)</small><strong>290.56</strong><span><TokenIcon symbol="USDC"/> USDC</span></div><div className="preview-rate"><span>Illustrative rate</span><b>1 SOL ≈ 145.28 USDC</b></div><div className="preview-cta">Preview swap <ArrowUpRight size={17}/></div></div><div className="panel-note"><LockKeyhole size={13}/> No signing or network requests</div></div>;
  if(chapter===2)return <div className="preview-panel"><div className="preview-header"><span><History size={18}/> Activity</span><DemoPill/></div><div className="preview-activity"><small>Example transaction history</small>{[{label:"Received",symbol:"SOL",amount:"+5.00 SOL",icon:ArrowDownLeft,tone:"positive"},{label:"Swapped",symbol:"ETH",amount:"0.10 ETH",icon:Repeat2,tone:"neutral"},{label:"Sent",symbol:"USDC",amount:"−20 USDC",icon:ArrowUpRight,tone:"neutral"},{label:"Received",symbol:"ETH",amount:"+0.04 ETH",icon:ArrowDownLeft,tone:"positive"}].map((item,i)=><div className="activity-line" key={i}><span className={`activity-symbol ${item.tone}`}><item.icon size={21}/></span><div><b>{item.label}</b><small>Sample event · {item.symbol}</small></div><strong>{item.amount}</strong></div>)}</div><div className="panel-note"><ScanLine size={13}/> Illustrative activity only</div></div>;
  if(chapter===3)return <div className="preview-panel key-preview"><div className="preview-header"><span><KeyRound size={18}/> Key lab</span><DemoPill text="Test only"/></div><div className="key-emblem"><span className="key-emblem-ring"/><span className="key-emblem-ring second-ring"/><LockKeyhole size={48} strokeWidth={1.5}/></div><h3>Local by design.</h3><p>Two chains. One educational workspace.</p><div className="key-networks"><span><TokenIcon symbol="SOL"/> Solana <Check size={15}/></span><span><TokenIcon symbol="ETH"/> Ethereum <Check size={15}/></span></div><div className="panel-note">Do not use recovery phrases tied to real funds.</div></div>;
  return <div className="preview-panel portfolio-preview"><div className="preview-header"><span><span className="mini-avatar"><Brand small/></span> Demo account <ChevronRight size={14}/></span><DemoPill/></div><div className="preview-balance"><small>Sample portfolio</small><strong>{usd(sampleTotal)}</strong><span>Illustrative balance</span></div><MiniChart className="preview-trend"/><div className="preview-actions">{[{name:"Receive",Icon:ArrowDownLeft},{name:"Send",Icon:ArrowUpRight},{name:"Swap",Icon:Repeat2},{name:"Buy",Icon:Plus}].map(a=><div key={a.name}><i><a.Icon size={20}/></i><small>{a.name}</small></div>)}</div><div className="preview-assets"><div className="preview-list-label">Your sample assets <span>Value</span></div>{assets.slice(0,3).map(a=><div className="preview-asset" key={a.symbol}><TokenIcon symbol={a.symbol}/><div><b>{a.name}</b><small>{a.quantity} {a.symbol}</small></div><strong>{usd(a.price*a.quantity)}</strong></div>)}</div></div>
}

function Storyboard(){
 const target=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target,offset:["start start","end end"]});
 const [chapter,setChapter]=useState(0);
 const indicator=useTransform(scrollYProgress,[0,1],[0.06,1]);
 const drift=useTransform(scrollYProgress,[0,.45,1],[8,-10,8]);
 const rotate=useTransform(scrollYProgress,[0,.5,1],[-5,2,-4]);
 useMotionValueEvent(scrollYProgress,"change",value=>{if(reduced || !target.current || target.current.offsetHeight <= window.innerHeight+80)return;setChapter(Math.min(chapters.length-1,Math.max(0,Math.floor(value*chapters.length))));});
 const step=chapters[chapter];
 function seek(index:number){setChapter(index);if(!reduced&&target.current&&target.current.offsetHeight>window.innerHeight+80){const el=target.current;const distance=Math.max(1,el.offsetHeight-window.innerHeight);window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY+distance*(index/chapters.length+.035),behavior:"smooth"});}}
 return <section id="story" className="story-section">
   <div className="section-intro"><span className="section-kicker"><Sparkles size={15}/> THE INTERACTIVE TOUR</span><h2>Discover a different<br/>kind of wallet.</h2><p>Scroll through four chapters, or choose a feature to jump right in.</p></div>
   <div className="story-scroll" ref={target}>
     <div className={`story-pin tone-${step.tone}`} data-chapter={step.label}>
       <div className="story-controls"><div className="story-tabs" aria-label="Story chapters">{chapters.map((item,i)=><button key={item.label} aria-pressed={chapter===i} onClick={()=>seek(i)} className={chapter===i?"selected":""}><item.icon size={16}/><span>{item.label}</span></button>)}</div><div className="story-progress" aria-hidden="true"><motion.i style={{scaleX:indicator}}/></div><span className="story-count">{String(chapter+1).padStart(2,"0")} / {String(chapters.length).padStart(2,"0")}</span></div>
       <div className="story-content">
         <AnimatePresence mode="wait" initial={false}><motion.div className="story-copy" key={step.label} initial={reduced?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-15}} transition={{duration:.35,ease:easing}}>
           <div className="chapter-icon"><step.icon size={28} strokeWidth={1.8}/></div><h3>{step.title}</h3><p>{step.text}</p><Link className="kaz-button story-button" href={step.href}>{step.cta}<ArrowUpRight size={18}/></Link>
         </motion.div></AnimatePresence>
         <div className="story-visual"><div className="story-ellipse one"/><div className="story-ellipse two"/><div className="story-ellipse three"/><motion.div className="story-back-card" style={reduced?{}:{y:drift,rotate}}><Brand small/><span>THE KAZ EXPERIENCE</span><div className="decor-ring"/></motion.div><AnimatePresence mode="wait" initial={false}><motion.div className="story-front-card" key={step.label} initial={reduced?false:{opacity:0,y:30,scale:.95,rotate:3}} animate={{opacity:1,y:0,scale:1,rotate:0}} exit={{opacity:0,y:reduced?0:-20,scale:.97}} transition={{duration:.42,ease:easing}}><PreviewCard chapter={chapter}/></motion.div></AnimatePresence></div>
       </div>
       <div className="story-bottom"><span><span className="demo-dot"/> Product preview · no live network</span><button onClick={()=>seek((chapter+1)%chapters.length)}>{chapter===chapters.length-1?"Replay tour":"Next chapter"} <ArrowRight size={15}/></button></div>
     </div>
   </div>
 </section>
}

const features=[
 {title:"Explore assets",body:"Browse and search a fictional token market, with a sample watchlist.",href:"/wallet?tab=discover",icon:Compass,tone:"f-lilac",visual:"assets"},
 {title:"Send & receive",body:"Step through a transfer preview without broadcasting or signing anything.",href:"/wallet?tab=send",icon:ArrowDownUp,tone:"f-mint",visual:"send"},
 {title:"Collectibles",body:"Explore a sample collection of original digital art.",href:"/wallet?tab=collectibles",icon:GalleryHorizontalEnd,tone:"f-peach",visual:"collect"},
 {title:"Activity in one place",body:"Inspect and filter illustrative transactions, with no connection to your accounts.",href:"/wallet?tab=activity",icon:History,tone:"f-slate",visual:"activity"}
] as const;
function FeatureVisual({kind}:{kind:typeof features[number]["visual"]}){
 if(kind==="assets")return <div className="feature-asset-list">{assets.slice(0,3).map(a=><div key={a.symbol}><TokenIcon symbol={a.symbol}/><b>{a.symbol}</b><span>{usd(a.price)}</span><small className={a.change<0?"negative":"positive"}>{a.change>0?"+":""}{a.change}%</small></div>)}</div>;
 if(kind==="send")return <div className="feature-transfer"><div className="mini-transfer-chip"><TokenIcon symbol="SOL" size="large"/><span>2.00 SOL<small>Sample transfer</small></span><ArrowUpRight size={20}/></div><div className="transfer-orbit"><ArrowDown size={22}/></div><div className="mini-transfer-chip"><span className="demo-person"><Wallet size={22}/></span><span>Demo recipient<small>No broadcast</small></span><ShieldCheck size={19}/></div></div>;
 if(kind==="collect")return <div className="feature-collect"><div className="collect-art art-1"><span/></div><div className="collect-art art-2"><span/></div><div className="collect-art art-3"><span/></div></div>;
 return <div className="feature-history">{["Received SOL","Swapped ETH","Sent USDC"].map((item,i)=><div key={item}><span className="history-symbol">{i===0?<ArrowDownLeft/>:i===1?<Repeat2/>:<ArrowUpRight/>}</span><div><b>{item}</b><small>Illustrative event</small></div><Check size={18}/></div>)}</div>
}

export default function KazLanding(){
 const reduced=useReducedMotion(), carousel=useRef<HTMLDivElement>(null), hero=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:hero,offset:["start start","end start"]});
 const heroScale=useTransform(scrollYProgress,[0,1],[1,1.11]);
 const heroMove=useTransform(scrollYProgress,[0,1],[0,85]);
 const reveal={initial:reduced?false:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.18},transition:{duration:.6,ease:easing}};
 return <div className="kaz-site"><SiteHeader/>
   <main id="main" className="landing-main">
     <section className="kaz-hero" ref={hero}>
       <motion.div className="hero-art" style={reduced?{}:{scale:heroScale,y:heroMove}}/>
       <div className="hero-shade"/>
       <motion.div className="hero-content" initial={reduced?false:{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.85,ease:easing}}>
         <span className="hero-status"><span className="pulse-dot"/> WALLET CONCEPT · V1</span>
         <h1>Your crypto <br/>world, in <br/><em>one orbit.</em></h1>
         <p>Explore a new way to experience multi-chain wallets, from portfolio previews to token swaps and local test accounts.</p>
         <div className="hero-actions"><Link href="/wallet" className="kaz-button hero-primary">Explore wallet <ArrowUpRight size={21}/></Link><Link href="/keys" className="hero-secondary">Test key lab <ChevronRight size={18}/></Link></div>
         <div className="hero-safety"><ShieldCheck size={16}/> Educational demo. No real funds or trades.</div>
       </motion.div>
       <a className="hero-scroll" href="#story"><span>Scroll to explore</span><ArrowDown size={18}/></a>
     </section>
     <div className="network-strip"><p>Two networks. One local test lab.</p><div><span><TokenIcon symbol="SOL" size="small"/> Solana</span><span><TokenIcon symbol="ETH" size="small"/> Ethereum</span><span className="network-note"><LockKeyhole size={15}/> No network connection</span></div></div>
     <Storyboard/>
     <section id="features" className="features-section">
       <motion.div {...reveal} className="features-head"><div><span className="section-kicker"><Compass size={15}/> THE PLAYGROUND</span><h2>More than a<br/>wallet preview.</h2></div><div className="carousel-controls"><button aria-label="Previous features" onClick={()=>carousel.current?.scrollBy({left:-380,behavior:reduced?"auto":"smooth"})}><ArrowLeft size={22}/></button><button aria-label="Next features" onClick={()=>carousel.current?.scrollBy({left:380,behavior:reduced?"auto":"smooth"})}><ArrowRight size={22}/></button></div></motion.div>
       <div className="features-carousel" ref={carousel}>{features.map((f,i)=><motion.article className={`feature-card ${f.tone}`} key={f.title} {...reveal} transition={{duration:.55,delay:reduced?0:i*.07,ease:easing}}><div className="feature-heading"><f.icon size={25}/><h3>{f.title}</h3><p>{f.body}</p></div><FeatureVisual kind={f.visual}/><Link className="feature-link" href={f.href}><span>Explore feature</span><ArrowUpRight size={21}/></Link></motion.article>)}</div>
     </section>
     <section id="security" className="security-section"><motion.div {...reveal} className="security-copy"><span className="section-kicker"><ShieldCheck size={16}/> SAFETY BY DESIGN</span><h2>Stay curious.<br/>Stay in control.</h2><p>Kaz is an educational project, not a production wallet. Explore the interface without connecting accounts, and keep any test recovery material on your device.</p><Link href="/keys" className="kaz-button primary">Explore test key lab <ArrowUpRight size={18}/></Link></motion.div><motion.div {...reveal} className="security-grid">{[{I:LockKeyhole,title:"Local test keys",body:"Derive disposable accounts in this browser. Recovery material is not deliberately persisted."},{I:ShieldCheck,title:"No transactions",body:"All portfolio data, transfer previews and swaps are simulated."},{I:Globe2,title:"Two key networks",body:"Explore the existing Solana and Ethereum derivation paths."},{I:Zap,title:"No RPC connections",body:"The demo uses bundled sample data, not a blockchain or live pricing feed."}].map((s,i)=><div key={i}><s.I size={27} strokeWidth={1.7}/><h3>{s.title}</h3><p>{s.body}</p></div>)}</motion.div></section>
     <section className="faq-section"><div><span className="section-kicker">GOOD TO KNOW</span><h2>Questions,<br/>answered.</h2></div><div className="faq-items">{[{q:"Can I send real crypto with Kaz?",a:"No. Transfers, purchases, swaps, collectibles and balances in the playground are frontend-only simulations. No transaction signing, real transfers or live holdings are available."},{q:"Can I create a wallet?",a:"The separate key lab can generate or recover a disposable test phrase and derive Solana and Ethereum accounts locally. Never enter a real recovery phrase or send funds to a test address."},{q:"Are prices and balances live?",a:"No. The playground shows clearly marked fictional sample data. Quotes are fixed examples and are not investment recommendations or live market prices."},{q:"Where can I see the source?",a:"Kaz Wallet is a public educational project. The source is available in the GitHub repository linked in the navigation and footer."}].map(f=><details key={f.q}><summary>{f.q}<Plus size={20}/></summary><p>{f.a}</p></details>)}</div></section>
     <section className="closing-banner"><div className="closing-orbit"/><motion.div {...reveal}><Brand small/><h2>Find your orbit.</h2><p>Try the interactive concept. No real funds, no account required.</p><Link className="kaz-button primary" href="/wallet">Open wallet playground <ArrowUpRight size={19}/></Link></motion.div></section>
   </main><SiteFooter/>
 </div>
}
