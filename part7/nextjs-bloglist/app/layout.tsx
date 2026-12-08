import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
export const metadata:Metadata={title:'Bloglist — Full Stack Open Next.js',description:'A blog application built with Next.js App Router and Server Actions.'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><div className="container"><nav><Link href="/">Home</Link><Link href="/blogs">Blogs</Link><Link href="/blogs/new">New blog</Link></nav>{children}</div></body></html>
}
