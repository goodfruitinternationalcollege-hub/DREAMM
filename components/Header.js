import Link from 'next/link'
export default function Header({cartCount=0}){
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/"><a className="font-bold text-xl text-[#5b3a29]">DreamSync</a></Link>
        <nav className="flex items-center gap-3">
          <Link href="/zone/fiction"><a className="px-3 py-1">FictionZone</a></Link>
          <Link href="/zone/epamphlet"><a className="px-3 py-1">E-Pamphlet</a></Link>
          <Link href="/zone/biblebox"><a className="px-3 py-1">Bible Box</a></Link>
          <Link href="/zone/faithwear"><a className="px-3 py-1">Faith Wears</a></Link>
          <Link href="/cart"><a className="px-3 py-1">Cart ({cartCount})</a></Link>
          <Link href="/account"><a className="px-3 py-1">Account</a></Link>
        </nav>
      </div>
    </header>
  )
}
