import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="font-bold text-xl">Farming Growth</h1>
        <ul className="flex gap-6">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/history">History</Link></li>
          <li><Link href="/technology">Technology</Link></li>
          <li><Link href="/challenges">Challenges</Link></li>
          <li><Link href="/solutions">Solutions</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  )
}
