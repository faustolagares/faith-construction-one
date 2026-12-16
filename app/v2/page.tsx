import type { Metadata } from 'next';
import { Manrope, Inter } from 'next/font/google';
import V2Home from '@/components/v2/V2Home';
import './v2.css';
const heading = Manrope({subsets:['latin'],variable:'--v2-heading',display:'swap'});
const body = Inter({subsets:['latin'],variable:'--v2-body',display:'swap'});
export const metadata: Metadata = {
 title:'A better space starts here — Design Preview',
 description:'Explore Faith Construction One’s new experience for pavers, pool decks and home remodeling in Northeast Florida.',
 robots:{index:false,follow:false}, alternates:{canonical:'/v2'},
 openGraph:{title:'Faith Construction One — A better space starts here',description:'Pavers, pool decks and home remodeling in Northeast Florida.',url:'https://www.faithconstructionone.com/v2',images:[{url:'/assets/paver/faith-construction-photo-paver-carousel-1.avif',alt:'Faith Construction One paver patio with a fire pit'}]},
};
export default function Page(){return <div className={`${heading.variable} ${body.variable}`}><V2Home /></div>}
