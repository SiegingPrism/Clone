import Link from "next/link";
import { Download } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md supports-[backdrop-filter]:bg-black/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">Cluely</span>
          </Link>
          <div className="hidden md:flex gap-6 text-sm text-gray-400">
            <Link href="#undetectability" className="hover:text-white transition-colors">Undetectability</Link>
            <Link href="#mobile" className="hover:text-white transition-colors">Mobile</Link>
            <Link href="#blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#download" className="hidden sm:flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
            <Download className="w-4 h-4" />
            <span>Download on the App Store</span>
          </Link>
          <Link href="#get-app" className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
            Get the desktop app
          </Link>
        </div>
      </div>
    </nav>
  );
}
