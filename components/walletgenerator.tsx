"use client"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import nacl from "tweetnacl";
import { generateMnemonic, mnemonicToSeedSync, validateMnemonic } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import { Button } from "@/components/ui/button";
import { Input } from '@/components/ui/input';
import { toast } from "sonner";
import { q } from "framer-motion/client";
import bs58 from "bs58";
import { ChevronDown, ChevronUp,Copy,Eye,EyeOff,Grid2X2,List,Trash,} from "lucide-react";
import { AlertDialogDemo } from "./alertdialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


interface Wallet { //object
    publicKey: string;
    privateKey: string;
    mnemonic: string;
    path: string;
}

const WalletGenerator = () => {


    const [mnemonicInput, setMnemonicInput] = useState<string>(""); // string
    const [mnemonicWords, setMnemonicWords] = useState<string[]>(Array(12).fill(" ")); //array of stringd
    const [pathType, setPathType] = useState<string[]>([]); // array of strings
    const [wallets, setWallets] = useState<Wallet[]>([]); //array of objects 
    const [showMnemonic, setShowMnemonic] = useState<boolean>(false);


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

    const copyToClipboard = (content: string) => {
        navigator.clipboard.writeText(content);
        toast.success("Copied to clipboard!");
    };

    //-----------------------------------------------------------------------------

    // generate wallet from the mnemonic which is either valid input or generation
    const generatewalletfromMnemonic = (
            pathType: string,
            mnemonic: string,
            accountIndex: number
            ): Wallet | null => {
        try {
            const seed = mnemonicToSeedSync(mnemonic);// we get 64 bytes from words
            const path = `m/44'/${pathType}'/${accountIndex}'/0'`;// we set the path for derivation
            const derivedSeed = derivePath(path, seed.toString("hex")).key;//we get derived seed of 32 bytes
            const secretnotencoded = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;//by keypair/ed25519 we get secret key from derived seed which is still binary 
            const privatekeyEncoded = bs58.encode(secretnotencoded) //encoded or string form of seccret key
            const publicnotencoded = Keypair.fromSecretKey(secretnotencoded).publicKey;
            const publickeyEncoded = publicnotencoded.toBase58();

                    
            console.log(`Wallet ${accountIndex}:`,pathType, publickeyEncoded, privatekeyEncoded, mnemonic);


            return {
                publicKey: privatekeyEncoded,
                privateKey: publickeyEncoded,
                mnemonic,
                path,
            }

        }
        catch (error) {
            toast.error("Failed to generate wallet. Please try again.");
            return null;
        }


    };


    //-----------------------------------------------------------------------------


    //generate secret phrase and call wallet function
    const checkinputandgenerateMnemonic = () => {

        let mnemonic = mnemonicInput.trim();

        if (mnemonic)//if mnemonic check if its wrong then error
        {
            if (!validateMnemonic(mnemonic)) {
                toast.error("Invalid recovery phrase. Please try again.");
                return;
            }
        }
        //if right then function to generate key pairs 

        else if (!mnemonic) //if mnemonic not present then generate
        {
            mnemonic = generateMnemonic();
        }

        const words = mnemonic.split(" ");
        setMnemonicWords(words);

        const wallet = generatewalletfromMnemonic(pathType[0], mnemonic, wallets.length); // pathType[0] === "501" wallets.length becomes account index or index number of wallet, 0,1,2

        if (wallet) {
            
            setWallets(prev => [...prev, wallet]);
            // const updatedWallets = [...wallets, wallet];
            // setWallets(updatedWallets);

            toast.success("Wallet generated Successfully!");
        }
    }

    //-----------------------------------------------------------------------------

    const AddWallet = () => {
        if (!mnemonicWords) {
        toast.error("No mnemonic found. Please generate a wallet first.");
        return;
        }

        const wallet = generatewalletfromMnemonic(
        pathType[0],
        mnemonicWords.join(" "),
        wallets.length
        );
        if (wallet) {
            // const updatedWallets = [...wallets, wallet];
            // setWallets(updatedWallets);
             setWallets(prev => [...prev, wallet]);
            
        
        toast.success("Wallet generated successfully!");
        }
    };

    //-----------------------------------------------------------------------------

    const DeleteWallet = (index: number) => {
        const updatedWallets = wallets.filter((_, i) => i !== index);
        const updatedPathTypes = pathType.filter((_, i) => i !== index);

        setWallets(updatedWallets);
        setPathType(updatedPathTypes);
        toast.success("Wallet deleted successfully!");
  };

      //-----------------------------------------------------------------------------


    const ClearWallets = () => {
        
        setWallets([]);
        setMnemonicWords([]);
        setPathType([]);
        toast.success("All wallets cleared.");
  };

    

    //-----------------------------------------------------------------------------


    return (
        <div id="0" className="flex flex-col gap-4">
            {wallets.length === 0 && (
                <motion.div
                    id="a"
                    className="flex flex-col gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        duration: 0.5, ease: "easeInOut",

                    }}
                >
                    {/* //generate wallet section */}
                    <div id="1" className="flex flex-col gap-4">
                        {pathType.length === 0 && (
                            <motion.div
                                id="b" className="flex flex-col gap-4 my-11" //learned that motion.div is itself an div with animation power 
                                initial={{ opacity: 0, x: -20 }}// learned how to animate so ther is initial animate and transition
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut", }}

                            >
                                <div id="1.0" className="flex gap-4 justify-between items-center py-2">
                                    <div id="1.0.0" className="flex flex-col gap-2"><h1 className="tracking-tight font-bold text-5xl">Kaz Wallet Supports Multiple Blockchains</h1>
                                        <p className="text-neutral-400 font-semibold text-2xl font-['doto']">Choose a Blockchain to get Started</p></div>
                                </div>

                                <div id="1.1" className="flex justify-between">
                                    <div id="1.1.0" className="">
                                        <Button className=" px-12 m-1.5 ml-0 bg-[#B6BBDE] cursor-pointer" onClick={() => {
                                            setPathType(["501"]);
                                            toast.success(
                                                "Wallet selected. Please generate a wallet to continue."
                                            );
                                        }}>Solana</Button>

                                        <Button className=" m-1.5 ml-0 bg-[#B6BBDE] cursor-pointer " onClick={() => {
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
                                transition={{ duration: 0.5, ease: "easeInOut", }}

                                id="1" className="flex flex-col gap-4 my-11" //learned that motion.div is itself an div with animation power 
                            >
                                <div id="1.0" className="flex gap-4 justify-between items-center ">
                                    <div id="1.0.0" className="flex flex-col gap-2"><h1 className="tracking-tight font-bold text-5xl">Secret Recovery Phrase</h1>
                                        <p className="text-neutral-400 font-semibold text-2xl font-['doto']">Save these words in a safe place</p></div>
                                </div>

                                <div id="1.1" className=" w-full ">
                                    <div id="1.1.0" className="flex md:flex-row gap-4 items-center ">
                                        <Input className="m-2 mr-0 ml-0 h-10 placeholder:text-base" placeholder="Enter your secret phrase (or leave blank to generate)" onChange={(e) => setMnemonicInput(e.target.value)}
                                            value={mnemonicInput} ></Input>

                                        <Button className=" m-1.5 ml-0 h-6 mr-0  bg-[#B6BBDE] cursor-pointer " onClick={() => {
                                            checkinputandgenerateMnemonic();
                                        }}>{mnemonicInput ? "Add Wallet" : "Generate Wallet"}</Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}


                    </div>
                </motion.div>
            )
            }
            {/* //show secret phase and wallets */}
            {mnemonicWords && wallets.length > 0 && (

                <motion.div
                    id="a"
                    className="flex flex-col gap-4 "
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut", }}
                >
                    <div id="1"className="flex flex-col gap-4 group border p-8 rounded-lg cursor-pointer" onClick={() => setShowMnemonic(!showMnemonic)}>

                        <div id="1.0" className="flex justify-between">
                            <span className="tracking-tight font-bold text-3xl">Your Secret Phrase</span>

                            <Button className="px-4 py-2 cursor-pointer "onClick={() => setShowMnemonic(!showMnemonic)}
                                    variant="ghost" >
                                        {showMnemonic ? ( <ChevronUp className="size-4" /> ) : ( <ChevronDown className="size-4" /> )}
                            </Button>
                        </div>
                        {/* //snow words */}

                        {showMnemonic &&(

                            <motion.div 
                                id="aa"
                                className="flex flex-col justify-between items-center w-full "
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut", }}
                                onClick={(e) =>  { e.stopPropagation();
                                                  copyToClipboard(mnemonicWords.join(" "))}} // learned how to copy to clipboard  and joins the array of words into one sentence
                                >
                                    <motion.div
                                        id="aaa"
                                        className="grid  lg:grid-cols-4 gap-2 justify-center w-full items-center mx-auto my-8 "
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, ease: "easeInOut", }}
                                    >
                                        {mnemonicWords.map((word, index) => ( //learned mapping 
                                        <p key={index}  className="md:text-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 rounded-lg p-4 text-center" >{word} </p>
                                        ))}
                                        
                                    </motion.div>

                                <div className="flex w-full"><div className="flex gap-0.5 font-['doto'] hover:text-primary/80 transition-all duration-200">Click anywhere to Copy</div></div>
                            </motion.div>
                        )}


                    </div>
                    {/* //show wallets */}
                    {wallets.length > 0 &&(

                        <motion.div
                                id="bb"
                                className="flex flex-col justify-between  w-full m-4 ml-0 "
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut", }}
                        >
                            <div className=" flex justify-between ">
                                <h1 className="tracking-tight font-bold text-4xl">Solana Wallet</h1>

                                         <div className="flex gap-4 ">
                                            
                                          <Button className=" px-7 bg-[#B6BBDE] cursor-pointer "onClick={()=>AddWallet()}>Add Wallet</Button>
                                          
                                            <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button className=" px-5 bg-[#f36053] cursor-pointer">Clear Wallets</Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure you want to delete all wallets?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete your wallets and keys from local storage.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                                                <AlertDialogAction className="text-destructive cursor-pointer" onClick={()=>{ClearWallets()}}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                            </AlertDialog>                                        
                                          
                                        </div>
                            </div>
                            {wallets.map((wallet,index)=>(
                                <motion.div
                                
                                key={index}
                                className="flex flex-col justify-between   m-4 mx-0 rounded-2xl border "
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut", }}
                                >
                                    <div className="flex px-8 py-6 justify-between items-center">
                                    <h3 className="font-bold text-2xl md:text-3xl tracking-tight ">Wallet {index + 1} </h3>
                                    <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" className="  flex px-4 items-center cursor-pointer"><Trash className="size-4 text-destructive" /></Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure you want to delete this wallet?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete your wallet and keys from local storage.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                                                <AlertDialogAction className="text-destructive cursor-pointer"  onClick={()=>{
                                                    DeleteWallet(index)
                                                }}>Delete</AlertDialogAction> 
                                                {/* //here goes action of calling delete function */}
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                            </AlertDialog> 
                                    </div>
                                    {/* //keypairs */}
                                    <div className="flex flex-col  px-8 py-4 rounded-2xl  bg-secondary/50 gap-8">

                                        <div className="flex justify-between flex-col gap-2">
                                            <span className="text-2xl font-[doto] tracking-tight">Public Key</span>
                                            {/* //learned on hover use transition and duration to make it animate */}
                                            <p className="font-[doto] cursor-pointer text-primary/80 hover:text-primary transition-all duration-300 truncate" onClick={() =>  {copyToClipboard(mnemonicWords.join(" "))}} >{wallet.publicKey}</p> 
                                        </div>

                                        <div className="flex justify-between flex-col gap-2">
                                            <span className="text-2xl font-[doto] tracking-tight">Private Key</span>
                                            {/* //learned on hover use transition and duration to make it animate */}
                                            <p className="font-[doto] cursor-pointer text-primary/80 hover:text-primary transition-all duration-300 truncate" onClick={() =>  {copyToClipboard(mnemonicWords.join(" "))}} >{wallet.privateKey}</p> 
                                        </div>

                                    </div>

                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </motion.div>
            )}
        </div>
    )


}




































export default WalletGenerator;