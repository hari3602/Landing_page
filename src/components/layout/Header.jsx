export default function Header(){
    return (
    <header className="sticky top-0 z-50 bg-white border-b">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            <span className="font-semibold text-lg">Studio</span>
            <ul className="hidden md:flex gap-8 text-sm text-gray-600">
                <li>Products</li>
                <li>Blog</li>
                <li>About</li>
            </ul>
            <button className="bg-black text-white px-4 py-2 rounded-md text-sm">
                Login
            </button>
        </nav>
    </header>
    );
}