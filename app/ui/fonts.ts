import { Inter, Lusitana } from 'next/font/google';
//add fonts in Line 1
//this is Primary Font 'Inter' from Deisgn Team; html <body>
export const inter = Inter({ subsets: ['latin'] });

//this is Secondary Font 'Lusitana' from Deisgn Team; html <p>
export const lusitana = Lusitana({ 
    weight: ['400', '700'],
    subsets: ['latin'],
 });
