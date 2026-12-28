"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, CircleHelp, Copy, Eye, EyeOff, Fingerprint, KeyRound, LockKeyhole, Moon, Plus, ShieldCheck, Sun, Trash2, WalletCards, X } from "lucide-react";
import { useTheme } from "next-themes";
import { createRecoveryPhrase, deriveSolanaWallet, isValidRecoveryPhrase, normalizeMnemonic, type DerivedWallet } from "@/lib/wallet";
type Stage = "start" | "restore" | "backup" | "accounts";
const STEPS = ["Network", "Recovery phrase", "Accounts"];
function SolanaMark() { return <span className="solana-mark" aria-hidden="true"><i/><i/><i/></span>; }
function Brand() { return <span className="kazbrand"><span className="brand-symbol" aria-hidden="true"><i/><i/><i/><i/><i/></span><b>kaz<span>wallet</span></b></span>; }
function Address({ value, onCopy }: { value: string; onCopy: () => void }) {
  return <div className="address-box"><code>{value}</code><button className="icon-button" type="button" aria-label="Copy public address" title="Copy public address" onClick={onCopy}><Copy size={17}/></button></div>;
}
export default function WalletGenerator() {
  const [stage, setStage] = useState<Stage>("start");
  const [phrase, setPhrase] = useState("");
  const [input, setInput] = useState("");
  const [wallets, setWallets] = useState<DerivedWallet[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [secretIndex, setSecretIndex] = useState<number | null>(null);
  const [backedUp, setBackedUp] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [help, setHelp] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const modalRef = useRef<HTMLElement>(null);
  const hasModal=confirmReset||deleteIndex!==null||help;
  useEffect(()=>{
    if(!hasModal)return;
    const previous=document.activeElement as HTMLElement | null;
    const node=modalRef.current;
    node?.querySelector<HTMLElement>("button")?.focus();
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){setConfirmReset(false);setDeleteIndex(null);setHelp(false)}
      if(event.key==="Tab"&&node){const focusable=[...node.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")];if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}
    };
    document.addEventListener("keydown",onKey);
    return ()=>{document.removeEventListener("keydown",onKey);previous?.focus()};
  },[hasModal]);
  useEffect(()=>{
    if (!phrase) return;
    const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue=""};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[phrase]);
  const reset = () => {setPhrase("");setInput("");setWallets([]);setNextIndex(0);setRevealed(false);setShowInput(false);setSecretIndex(null);setBackedUp(false);setError("");setMessage("");setConfirmReset(false);setDeleteIndex(null);setStage("start");};
  const start = (value:string, recovery=false) => {
    try {
      const normalized=normalizeMnemonic(value);
      if(!isValidRecoveryPhrase(normalized)){setError("Enter a valid BIP-39 recovery phrase. Check the words and their order.");return}
      const first=deriveSolanaWallet(normalized,0);
      setPhrase(normalized);setWallets([first]);setNextIndex(1);setInput("");setShowInput(false);setError("");setMessage("");setRevealed(false);setBackedUp(false);
      setStage(recovery?"accounts":"backup");
    }catch{setError("Couldn't derive a wallet. No account was added.")}
  };
  const create=()=>{setError("");try{start(createRecoveryPhrase())}catch{setError("Couldn't create a recovery phrase.")}};
  const add=()=>{try{const account=deriveSolanaWallet(phrase,nextIndex);setWallets(previous=>[...previous,account]);setNextIndex(n=>n+1);setMessage("New account derived.");setSecretIndex(null)}catch{setError("Couldn't derive another account.")}};
  const copyAddress=async (address:string)=>{try{await navigator.clipboard.writeText(address);setMessage("Public address copied.")}catch{setMessage("Clipboard unavailable; select the public address to copy.")}};
  const activeStep=stage==="start"?0:stage==="accounts"?2:1;
  const navigateBack=()=>{if(phrase)setConfirmReset(true);else reset()};
  return <div className="wallet-app">
    <header className="wallet-header">
      <button type="button" aria-label="KazWallet home" className="brand-link" onClick={navigateBack}><Brand/></button>
      <div className="header-right"><span className="local-status"><span/> Local session</span><button className="ghost-button help-button" aria-label="Help" onClick={()=>setHelp(true)}><CircleHelp size={17}/> Help</button>
      <button className="icon-button theme-button" aria-label="Toggle color theme" onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}>{resolvedTheme==="light"?<Moon size={19}/>:<Sun size={19}/>}</button></div>
    </header>
    <main className="wallet-main">
      <nav className="progress-steps" aria-label="Wallet setup progress">
        {STEPS.map((label,i)=><div key={label} className={i===activeStep?"step active":i<activeStep?"step done":"step"} aria-current={i===activeStep?"step":undefined}><span className="step-number">{i<activeStep?<Check size={13}/>:i+1}</span><span>{label}</span>{i<STEPS.length-1&&<ChevronRight size={14} className="step-chevron"/>}</div>)}
      </nav>
      {stage==="start" ? <section className="landing-grid">
        <div className="landing-copy">
          <div className="eyebrow"><span/> SOLANA KEY DERIVATION STUDIO</div>
          <h1>Your keys.<br/>Your <em>workspace.</em></h1>
          <p>Create a test wallet or explore how a recovery phrase derives multiple Solana accounts. No account signup or transaction connection.</p>
          <div className="network-card"><div className="network-logo"><SolanaMark/></div><div className="network-title"><strong>Solana</strong><small>Ed25519 · BIP-44</small></div><span className="selected-network"><Check size={13}/> Selected</span></div>
          <button className="primary-button" onClick={create}><Plus size={20}/> Create a test wallet <ArrowRight className="right-arrow" size={20}/></button>
          <button className="secondary-button" onClick={()=>{setStage("restore");setError("")}}><KeyRound size={19}/> Recover a test wallet <ArrowRight className="right-arrow" size={18}/></button>
          <p className="network-note">Ethereum is not implemented yet. This release derives Solana accounts only.</p>
          {error&&<p className="form-error" role="alert">{error}</p>}
        </div>
        <div className="visual-panel" aria-label="Illustration of a wallet derived from a recovery phrase">
          <div className="visual-top"><span className="visual-label"><span/> KEY STRUCTURE</span><Fingerprint size={25}/></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="demo-wallet"><div className="demo-top"><SolanaMark/><span>Solana</span><LockKeyhole size={18}/></div><div className="demo-icon"><WalletCards size={34}/></div><div><small>DERIVED ACCOUNT</small><strong>Account 01</strong></div><div className="demo-address">Public address <span>•••• •••• ••••</span></div></div>
          <div className="visual-bottom"><span><ShieldCheck size={16}/> Browser-local generation</span><span>Illustration · no wallet loaded</span></div>
        </div>
      </section> : <>
        <button className="back-link" onClick={navigateBack}><ArrowLeft size={16}/> Start over</button>
        {stage==="restore"&&<section className="setup-panel">
          <div className="section-icon"><KeyRound size={27}/></div><h1>Recover a test wallet.</h1>
          <p>Enter a test BIP-39 phrase to derive its first Solana account. Do not enter a recovery phrase connected to actual funds.</p>
          <label htmlFor="phrase-input">Recovery phrase</label><div className="input-wrap">
            <input id="phrase-input" type={showInput?"text":"password"} autoComplete="off" autoCapitalize="none" spellCheck={false} value={input} onChange={e=>{setInput(e.target.value);setError("")}} placeholder="Enter words separated by spaces"/>
            <button className="icon-button" type="button" aria-label={showInput?"Hide recovery phrase":"Show recovery phrase input"} onClick={()=>setShowInput(v=>!v)}>{showInput?<EyeOff size={19}/>:<Eye size={19}/>}</button></div>
          {error&&<p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" disabled={!input.trim()} onClick={()=>start(input,true)}>Derive test account <ArrowRight size={19}/></button>
        </section>}
        {stage==="backup"&&<section className="setup-panel backup-panel">
          <div className="section-icon"><LockKeyhole size={27}/></div><h1>Back up your test phrase.</h1>
          <p>These words restore every account derived from this test wallet. Kept only in this browser session; never share them.</p>
          <div className="phrase-card"><div className="phrase-head"><strong>12-word recovery phrase</strong><button className="ghost-button" onClick={()=>setRevealed(v=>!v)}>{revealed?<EyeOff size={17}/>:<Eye size={17}/>} {revealed?"Hide":"Reveal"}</button></div>
          {revealed?<div className="word-grid">{phrase.split(" ").map((word,i)=><span key={i}><small>{i+1}</small>{word}</span>)}</div>:<div className="concealed"><LockKeyhole size={25}/> <span>Hidden for your privacy</span></div>}</div>
          <label className="check-row"><input type="checkbox" checked={backedUp} onChange={e=>setBackedUp(e.target.checked)}/> I understand this is an educational test wallet. I have recorded the phrase safely if I need to recover it.</label>
          <button className="primary-button" disabled={!backedUp} onClick={()=>{setStage("accounts");setRevealed(false)}}>Continue to accounts <ArrowRight size={19}/></button>
        </section>}
        {stage==="accounts"&&<section className="accounts-workspace">
          <div className="account-heading"><div><div className="eyebrow"><span/> SOLANA WORKSPACE</div><h1>Your accounts.</h1><p>Derived locally from this recovery phrase. No balances or transactions are connected.</p></div><button className="primary-button compact" onClick={add}><Plus size={19}/> Add account</button></div>
          <div className="account-summary"><div className="summary-network"><div className="network-logo"><SolanaMark/></div><div><small>NETWORK</small><strong>Solana</strong></div></div><div><small>DERIVED ACCOUNTS</small><strong>{wallets.length}</strong></div><div><small>DERIVATION</small><strong>Ed25519</strong></div><div><small>STORAGE</small><strong>Session only</strong></div></div>
          <div className="account-layout"><section className="account-list"><h2>Account list</h2>{wallets.length===0?<div className="empty-panel">No accounts in this session. Add an account to derive the next index.</div>:wallets.map(w=><article className="account-card" key={w.index}>
            <div className="account-card-head"><div className="account-avatar"><WalletCards size={21}/></div><div><strong>Account {String(w.index+1).padStart(2,"0")}</strong><small>{w.path}</small></div><button className="icon-button account-delete" aria-label={`Remove account ${w.index+1}`} onClick={()=>setDeleteIndex(w.index)}><Trash2 size={17}/></button></div>
            <label>Public address</label><Address value={w.address} onCopy={()=>copyAddress(w.address)}/>
            <div className="secret-row"><span><LockKeyhole size={15}/> Private key</span><button className="ghost-button" onClick={()=>setSecretIndex(secretIndex===w.index?null:w.index)}>{secretIndex===w.index?<EyeOff size={15}/>:<Eye size={15}/>} {secretIndex===w.index?"Hide":"Reveal test key"}</button></div>
            {secretIndex===w.index&&<div className="secret-output"><p>Never share or use this test key with real funds.</p><code>{w.secretKey}</code></div>}
          </article>)}</section>
          <aside className="session-panel"><h2>Session controls</h2><div className="session-info"><ShieldCheck size={22}/><p>Recovery words and private keys are held in memory, not stored in browser storage. Refreshing or ending this session removes them from the interface.</p></div><button className="secondary-button" onClick={()=>setRevealed(v=>!v)}>{revealed?<EyeOff size={17}/>:<Eye size={17}/>} {revealed?"Hide recovery phrase":"Reveal recovery phrase"}</button>{revealed&&<div className="word-grid side-words">{phrase.split(" ").map((word,i)=><span key={i}><small>{i+1}</small>{word}</span>)}</div>}
          <button className="danger-button" onClick={()=>setConfirmReset(true)}><Trash2 size={17}/> End session</button><p className="network-note">Ending a session does not remove any account from a blockchain.</p></aside></div>
          {error&&<p className="form-error" role="alert">{error}</p>}{message&&<p className="status-message" role="status"><Check size={16}/>{message}</p>}
        </section>}
      </>}
      <aside className="safety-bar"><ShieldCheck size={22}/><div><strong>Built for learning, not custody.</strong><p>Unaudited educational project. Use only test phrases and never deposit real assets. No sending, receiving, balance lookup, or signing features.</p></div></aside>
    </main>
    <footer className="wallet-footer"><span>Designed &amp; developed by Kazo.</span><a href="https://github.com/kazo-ai/kaz-wallet" target="_blank" rel="noopener noreferrer">Source code <ArrowRight size={14}/></a></footer>
    {(confirmReset||deleteIndex!==null||help)&&<div className="modal-backdrop" onClick={()=>{setConfirmReset(false);setDeleteIndex(null);setHelp(false)}}>
      <section ref={modalRef} className="wallet-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()}>
      <button className="icon-button modal-close" aria-label="Close dialog" onClick={()=>{setConfirmReset(false);setDeleteIndex(null);setHelp(false)}}><X size={20}/></button>
      {help?<><h2 id="modal-title">How KazWallet works</h2><p>A BIP-39 mnemonic is used to derive Solana keys at <code>{"m/44'/501'/index'/0'"}</code>. Each added account uses a new index. This is a learning project, not a production wallet.</p><button className="primary-button" onClick={()=>setHelp(false)}>Got it</button></>:confirmReset?<><h2 id="modal-title">End this test session?</h2><p>All derived keys and the recovery phrase will be removed from the interface. You need the phrase to recover these accounts again.</p><div className="modal-actions"><button className="secondary-button" onClick={()=>setConfirmReset(false)}>Cancel</button><button className="danger-button" onClick={reset}>End session</button></div></>:<><h2 id="modal-title">Remove this account?</h2><p>This removes the account from the list only. It does not invalidate its key or change anything on-chain. New accounts use a new index.</p><div className="modal-actions"><button className="secondary-button" onClick={()=>setDeleteIndex(null)}>Cancel</button><button className="danger-button" onClick={()=>{setWallets(ws=>ws.filter(w=>w.index!==deleteIndex));setSecretIndex(null);setDeleteIndex(null);setMessage("Account removed from session.")}}>Remove account</button></div></>}
      </section></div>}
  </div>;
}
