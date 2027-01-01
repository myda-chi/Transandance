import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Application branding */}
        <Link to="/" className="text-2xl font-bold text-sky-600">
          Transcendence
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-sky-600">
            Home
          </Link>

          <Link to="/parent/login" className="text-gray-700 hover:text-sky-600">
            Parent Login
          </Link>

          <Link to="/child/login" className="text-gray-700 hover:text-sky-600">
            Child Login
          </Link>

          <Link
            to="/parent/register"
            className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
          >
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
