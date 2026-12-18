import { Academy, meta, slugs } from '@/components/Academy';
const lang = 'zh';
type Props = {params: Promise<{slug:string}>};
export function generateStaticParams() {return slugs;}
export async function generateMetadata({params}:Props) {return meta(lang,(await params).slug);}
export default async function Page({params}:Props) {return <Academy lang={lang} slug={(await params).slug}/>;}
