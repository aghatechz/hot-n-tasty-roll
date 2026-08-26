import './globals.css'; import type {Metadata} from 'next';
export const metadata:Metadata={title:'Pathan | Authentic Pakistani Cuisine',description:'Traditional flavours, served with pride.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
