"use client"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import nacl from "tweetnacl";
import { generateMnemonic, mnemonicToSeedSync } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { toast } from "sonner";

const WalletGenerator = () => {

    const [pathType, setPathType] = useState<string[]>([]);
    // useEffect(() => {
    //     const mnemonic = generateMnemonic();
    //     const seed = mnemonicToSeedSync(mnemonic);

    //     console.log("Mnemonic:", mnemonic);

    //     for (let i = 0; i < 4; i++) {
    //         const path = `m/44'/501'/${i}'/0'`;
    //         const derivedSeed = derivePath(path, seed.toString("hex")).key;
    //         const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    //         console.log(`Wallet ${i}:`, Keypair.fromSecretKey(secret).publicKey.toBase58());
    //     }
    // }, []);

    return(
        <div id="0" className="flex flex-col gap-4">
            
                {pathType.length === 0 && (
            <motion.div
                initial={{ opacity: 0, x: -20 }}// learned how to animate so ther is initial animate and transition
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut",}}

                id="1" className="flex flex-col gap-4 my-11" //learned that motion.div is itself an div with animation power 
              >
                        <div id="1.0" className="flex gap-4 justify-between items-center py-2">
                            <div id="1.0.0" className="flex flex-col gap-2"><h1 className="tracking-tight font-bold text-5xl">Kaz Wallet Supports Multiple Blockchains</h1>
                                <p className="text-neutral-400 font-semibold text-2xl font-['doto']">Choose a Blockchain to get Started</p></div>
                        </div>

                        <div id="1.1" className="flex justify-between">
                            <div id="1.1.0" className="">
                                <Button className=" px-12 m-1.5 ml-0 bg-[#B6BBDE]" onClick={() => {
                                    setPathType(["501"]);
                                    toast.success(
                                     "Wallet selected. Please generate a wallet to continue."
                      );
                                }}>Solana</Button>

                                <Button className=" m-1.5 ml-0 bg-[#B6BBDE]" onClick={() => {
                                    setPathType(["60"]);
                                    toast.success(
                                     "Wallet selected. Please generate a wallet to continue."
                      );
                                }}>Ethereum</Button>
                            </div>
                        </div>
            </motion.div>)}
                
                {pathType.length !== 0 && (
                    <motion.div 
                
                initial={{ opacity: 0, x: -20 }}// learned how to animate so ther is initial animate and transition
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut",}}

                id="1" className="flex flex-col gap-4 my-11" //learned that motion.div is itself an div with animation power 
              >
                        <div id="1.0" className="flex gap-4 justify-between items-center ">
                            <div id="1.0.0" className="flex flex-col gap-2"><h1 className="tracking-tight font-bold text-5xl">Secret Recovery Phrase</h1>
                                <p className="text-neutral-400 font-semibold text-2xl font-['doto']">Save these words in a safe place</p></div>
                        </div>

                        <div id="1.1" className=" w-full ">
                            <div id="1.1.0" className="flex md:flex-row gap-4 items-center ">
                                <Input className="m-2 mr-0 ml-0 h-10 placeholder:text-base" placeholder="Enter your secret phrase (or leave blank to generate)" ></Input>

                                <Button className=" m-1.5 ml-0 h-6 mr-0  bg-[#B6BBDE]" onClick={() => {
                                    
                                }}>Generate Wallet</Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            
    
        </div>

    )
}
































export default WalletGenerator;