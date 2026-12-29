"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp, Copy, Eye, EyeOff, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { createRecoveryPhrase, deriveWallet, isValidRecoveryPhrase, normalizeMnemonic, type Network, type DerivedWallet } from "@/lib/wallet";

const networks: Network[] = ["Solana", "Ethereum"];
const accent = "bg-[#B6BBDE] text-[#222436] hover:bg-[#a8afd7] cursor-pointer";
const freshIndexes = () => ({ Solana: 0, Ethereum: 0 });
export default function WalletGenerator() {
  const [network, setNetwork] = useState<Network | null>(null);
  const [phrase, setPhrase] = useState("");
  const [input, setInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [showPhrase, setShowPhrase] = useState(false);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [wallets, setWallets] = useState<DerivedWallet[]>([]);
  const [indexes, setIndexes] = useState(freshIndexes);
  const [error, setError] = useState("");
  const active = wallets.filter(wallet => wallet.network === network);

  useEffect(() => {
    const hide = () => { setShowPhrase(false); setShowKeys({}); setShowInput(false); };
    const onVisibility = () => { if (document.hidden) hide(); };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", hide);
    return () => { document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("blur", hide); };
  }, []);

  function create() {
    if (!network) return;
    const normalized = normalizeMnemonic(input);
    if (normalized && !isValidRecoveryPhrase(normalized)) {
      setError("Enter a valid English BIP-39 recovery phrase, or leave the field blank.");
      return;
    }
    try {
      const nextPhrase = normalized || createRecoveryPhrase();
      const account = deriveWallet(network, nextPhrase, 0);
      setWallets([account]);
      setIndexes({ ...freshIndexes(), [network]: 1 });
      setPhrase(nextPhrase); setInput(""); setShowInput(false); setError("");
    } catch { setError("Could not derive a wallet. Please try again with a test recovery phrase."); }
  }
  function choose(next: Network) {
    setNetwork(next); setError(""); setShowKeys({}); setShowPhrase(false);
  }
  function add() {
    if (!network || !phrase) return;
    const index = indexes[network];
    try {
      const account = deriveWallet(network, phrase, index);
      setWallets(previous => [...previous, account]);
      setIndexes(previous => ({ ...previous, [network]: index + 1 }));
      setError(""); toast.success(`${network} wallet added`);
    } catch { setError("Could not derive this account. Your existing wallets are unchanged."); }
  }
  function clear() {
    setPhrase(""); setInput(""); setWallets([]); setIndexes(freshIndexes()); setNetwork(null);
    setShowInput(false); setShowPhrase(false); setShowKeys({}); setError("");
  }
  async function copyAddress(address: string) {
    try { await navigator.clipboard.writeText(address); toast.success("Address copied"); }
    catch { toast.error("Copy unavailable. Select the address to copy it manually."); }
  }
  function remove(wallet: DerivedWallet) {
    setWallets(previous => previous.filter(item => item.network !== wallet.network || item.index !== wallet.index));
    setShowKeys(previous => { const next = { ...previous }; delete next[`${wallet.network}-${wallet.index}`]; return next; });
    toast.success("Wallet removed from this session");
  }

  return <div className="flex flex-col gap-4">
    {!phrase ? (
      <section className="flex flex-col gap-4 my-8 md:my-11">
        {!network ? <>
          <div className="flex flex-col gap-2 py-2">
            <h1 className="tracking-tight font-bold text-4xl md:text-5xl">Kaz Wallet Supports Multiple Blockchains</h1>
            <p className="text-neutral-500 dark:text-neutral-400 font-semibold text-xl md:text-2xl">Choose a Blockchain to get Started</p>
          </div>
          <div className="flex flex-wrap gap-2">{networks.map(n => <Button key={n} className={`${accent} ${n === "Solana" ? "px-12" : ""}`} onClick={() => choose(n)}>{n}</Button>)}</div>
          <p className="mt-2 text-xs text-muted-foreground">Educational demo · Test recovery phrases only · No transactions</p>
        </> : <>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => {setNetwork(null); setInput(""); setError(""); setShowInput(false);}}><ArrowLeft/> Back</Button>
            <span className="rounded-full border px-3 py-1 text-xs font-semibold">{network}</span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="tracking-tight font-bold text-4xl md:text-5xl">Secret Recovery Phrase</h1>
            <p className="text-neutral-500 dark:text-neutral-400 font-semibold text-xl md:text-2xl">Save these words in a safe place</p>
          </div>
          <form className="flex flex-col md:flex-row gap-3 md:items-center" onSubmit={event => {event.preventDefault(); create();}}>
            <div className="flex flex-1 min-w-0 gap-2">
              <Input aria-label="Test recovery phrase" className="h-10 flex-1 min-w-0" type={showInput ? "text" : "password"} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Enter your secret phrase (or leave blank to generate)" value={input} onChange={event => {setInput(event.target.value); setError("");}}/>
              <Button variant="outline" type="button" size="icon" className="h-10 w-10" aria-label={showInput ? "Hide recovery input" : "Show recovery input"} onClick={() => setShowInput(!showInput)}>{showInput ? <EyeOff/> : <Eye/>}</Button>
            </div>
            <Button className={accent} type="submit">{input.trim() ? "Recover Wallet" : "Generate Wallet"}</Button>
          </form>
          <p className="text-xs text-muted-foreground">Use only a new or disposable test phrase. Keys are kept in this tab’s memory, not saved or sent to a server.</p>
        </>}
      </section>
    ) : <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 border p-5 md:p-8 rounded-lg">
        <button className="flex items-center justify-between gap-4 text-left w-full cursor-pointer" onClick={() => setShowPhrase(!showPhrase)} aria-expanded={showPhrase}>
          <span className="tracking-tight font-bold text-2xl md:text-3xl">Your Secret Phrase</span>
          {showPhrase ? <ChevronUp className="size-5"/> : <ChevronDown className="size-5"/>}
        </button>
        {showPhrase ? <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 my-3">{phrase.split(" ").map((word, index) => <div key={index} className="flex items-center gap-3 bg-foreground/5 rounded-lg p-3 md:p-4 select-text"><span className="text-muted-foreground text-xs">{index + 1}</span><span className="font-semibold break-all">{word}</span></div>)}</div>
          <p className="text-xs text-muted-foreground">Keep it private. Do not use this demo to hold real funds.</p>
        </> : <p className="text-xs text-muted-foreground">Hidden until you choose to reveal it.</p>}
      </div>
      <div className="flex gap-2" aria-label="Wallet network">{networks.map(n => <Button key={n} variant={network === n ? "default" : "outline"} aria-pressed={network === n} className={network === n ? accent : "cursor-pointer"} onClick={() => choose(n)}>{n} <span className="text-xs opacity-70">({wallets.filter(w => w.network === n).length})</span></Button>)}</div>
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <h2 className="tracking-tight font-bold text-3xl md:text-4xl">{network} Wallets</h2>
        <div className="flex flex-wrap gap-2">
          <Button className={accent} onClick={add}>Add Wallet</Button>
          <AlertDialog><AlertDialogTrigger asChild><Button className="bg-[#f36053] text-white hover:bg-[#db4b3e] cursor-pointer">Clear Wallets</Button></AlertDialogTrigger>
            <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Clear every wallet and the recovery phrase?</AlertDialogTitle><AlertDialogDescription>This removes both networks and all secret material from this page’s state. Make sure you have your test phrase if you want to recover these accounts.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={clear}>Clear session</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      {!active.length && <div className="border rounded-2xl p-8"><p className="text-muted-foreground">No {network} accounts in this session. Choose Add Wallet to derive the next account.</p></div>}
      {active.map(wallet => {
        const id = `${wallet.network}-${wallet.index}`;
        const revealed = !!showKeys[id];
        return <article key={id} className="flex flex-col rounded-2xl border overflow-hidden">
          <div className="flex flex-wrap gap-2 px-5 md:px-8 py-5 justify-between items-center">
            <div><h3 className="font-bold text-2xl md:text-3xl tracking-tight">Wallet {wallet.index + 1}</h3><p className="text-xs text-muted-foreground font-mono mt-1 break-all">{wallet.path}</p></div>
            <AlertDialog><AlertDialogTrigger asChild><Button variant="ghost" size="icon" aria-label={`Delete wallet ${wallet.index + 1}`}><Trash2 className="size-4 text-destructive"/></Button></AlertDialogTrigger>
              <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Remove Wallet {wallet.index + 1}?</AlertDialogTitle><AlertDialogDescription>Removes this account from the page, not the blockchain. Adding an account uses the next derivation index.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => remove(wallet)}>Remove wallet</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
            </AlertDialog>
          </div>
          <div className="flex flex-col px-5 md:px-8 py-5 rounded-2xl bg-secondary/50 gap-6">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex items-center justify-between gap-2"><span className="text-xl md:text-2xl tracking-tight">Public Address</span><Button size="sm" variant="outline" onClick={() => copyAddress(wallet.address)}><Copy className="size-4"/> Copy</Button></div>
              <p className="font-mono text-sm text-primary/80 break-all select-all">{wallet.address}</p>
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex items-center justify-between gap-2"><span className="text-xl md:text-2xl tracking-tight">{wallet.network === "Solana" ? "Secret Key" : "Private Key"}</span><Button size="sm" variant="outline" onClick={() => setShowKeys(prev => ({ ...prev, [id]: !revealed }))}>{revealed ? <EyeOff/> : <Eye/>} {revealed ? "Hide" : "Reveal"}</Button></div>
              <p className="font-mono text-sm text-primary/80 break-all">{revealed ? wallet.secretKey : "••••••••••••••••••••••••••••••••"}</p>
            </div>
          </div>
        </article>;
      })}
      <p className="text-xs text-muted-foreground">Test accounts only · Hidden secrets automatically close when you leave the tab · Nothing is saved after refresh.</p>
    </section>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </div>;
}
