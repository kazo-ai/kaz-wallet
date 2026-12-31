import Link from "next/link";
import { ArrowLeft, ShieldCheck, KeyRound } from "lucide-react";
import WalletGenerator from "@/components/walletgenerator";
import { SiteHeader, SiteFooter } from "@/components/kaz-shared";
export default function KeyLab(){return <div className="kaz-site"><SiteHeader inner/><main className="key-lab-shell"><div className="key-lab-intro"><Link href="/wallet" className="back-link"><ArrowLeft size={17}/> Back to playground</Link><span className="section-kicker"><KeyRound size={16}/> LOCAL TEST KEY LAB</span><h1>Explore account derivation.</h1><p>Use only disposable test phrases. Leaving this page clears the current in-memory session.</p><div className="key-warning"><ShieldCheck size={20}/><span>Educational only. Never enter a recovery phrase tied to real funds or deposit assets into generated test accounts.</span></div></div><div className="key-generator-panel"><WalletGenerator/></div></main><SiteFooter/></div>}
