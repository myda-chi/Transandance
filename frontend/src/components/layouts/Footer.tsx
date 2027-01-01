
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="w-full bg-slate-900 text-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">

                <p className="text-sm">
                    © {new Date().getFullYear()} Transcendence. All rights reserved.
                </p>

                <nav aria-label="Legal navigation" className="flex gap-6">
                    <Link
                        to="/privacy"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        Privacy Policy
                    </Link>

                    <Link
                        to="/terms"
                        className="text-sm text-gray-300 hover:text-white"
                    >
                        Terms of Service
                    </Link>
                </nav>

            </div>
        </footer>
    );
}

export default Footer;
