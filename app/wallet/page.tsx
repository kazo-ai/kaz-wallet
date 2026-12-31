import KazPlayground from "@/components/kaz-playground";
export default async function WalletPage({searchParams}:{searchParams:Promise<{tab?:string}>}){const query=await searchParams;return <KazPlayground initialTab={query.tab}/>}
