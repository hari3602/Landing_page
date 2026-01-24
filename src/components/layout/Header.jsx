// export default function Header(){
//     return (
//     <header className="sticky top-0 z-50 bg-white border-b">
//         <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//             <span className="font-semibold text-lg">Studio</span>
//             <ul className="hidden md:flex gap-8 text-sm text-gray-600">
//                 <li>Products</li>
//                 <li>Blog</li>
//                 <li>About</li>
//             </ul>
//             <button className="bg-black text-white px-4 py-2 rounded-md text-sm">
//                 Login
//             </button>
//         </nav>
//     </header>
//     );
// }


export default function Header() {
  return (
    <header className="fixed top-2 z-30 w-full md:top-6"
    style={{ height: "var(--header-height)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Glass wrapper */}
        <div className="rounded-2xl bg-gradient-to-b from-white/40 to-white/10 p-[1px] shadow-lg shadow-black/5">
          
          {/* Actual header */}
          <div className="flex h-14 items-center justify-between rounded-2xl
            bg-white/50 backdrop-blur-md px-4"
          >
            {/* Brand */}
            <div className="flex flex-1 items-center">
              <span className="font-semibold text-lg text-gray-900">
                Studio
              </span>
            </div>

            {/* Nav */}
            <ul className="hidden md:flex gap-8 text-sm text-gray-600">
              <li className="cursor-pointer hover:text-gray-900 transition">
                Products
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition">
                Blog
              </li>
              <li className="cursor-pointer hover:text-gray-900 transition">
                About
              </li>
            </ul>

            {/* CTA */}
            <div className="flex flex-1 justify-end">
              <button className="inline-flex justify-center whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-200 dark:text-slate-800 bg-gradient-to-r from-slate-800 to-slate-700 dark:from-slate-200 dark:to-slate-100 dark:hover:bg-slate-100 shadow focus:outline-none focus:ring focus:ring-slate-500/50 focus-visible:outline-none focus-visible:ring focus-visible:ring-slate-500/50 relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white/.2)_50%,transparent_75%,transparent_100%)] dark:before:bg-[linear-gradient(45deg,transparent_25%,theme(colors.white)_50%,transparent_75%,transparent_100%)] before:bg-[length:250%_250%,100%_100%] before:bg-[position:200%_0,0_0] before:bg-no-repeat before:[transition:background-position_0s_ease] hover:before:bg-[position:-100%_0,0_0] hover:before:duration-[1500ms]">
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


