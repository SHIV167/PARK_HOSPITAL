import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase:new URL('https://park-hospitals-care.jhashiv5.chatgpt.site'),
  title:'Park Hospitals | Advanced Healthcare Across North India',
  description:'Explore Park Hospitals, one of North India’s leading multispeciality healthcare networks.',
  openGraph:{title:'Park Hospitals',description:'Advanced healthcare across North India',images:[{url:'/og.png',width:1536,height:1024}]},
  twitter:{card:'summary_large_image',title:'Park Hospitals',description:'Advanced healthcare across North India',images:['/og.png']}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
