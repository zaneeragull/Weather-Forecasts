import Link from "next/link";
// import { ModeToggle } from "../components/theme-provider";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold">Weather App</Link>
                <ul className="flex gap-4">
                    <li>
                        <Link href="/" className="hover:underline font-bold">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className="hover:underline font-bold">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="hover:underline font-bold">
                            Contact
                        </Link>
                    </li>
                </ul>
                {/* <ModeToggle /> */}
            </div>
        </nav>
    );
}
