import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white">
            <img src="/book.png" alt="book logo" />
            {/* <svg */}
            {/*   xmlns="http://www.w3.org/2000/svg" */}
            {/*   width="22" */}
            {/*   height="22" */}
            {/*   viewBox="0 0 24 24" */}
            {/*   fill="none" */}
            {/*   stroke="currentColor" */}
            {/*   strokeWidth="2" */}
            {/*   strokeLinecap="round" */}
            {/*   strokeLinejoin="round" */}
            {/* > */}
            {/*   <path d="M12 7v14" /> */}
            {/*   <path d="M3 18V5a2 2 0 0 1 2-2h4a3 3 0 0 1 3 3 3 3 0 0 1 3-3h4a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-5a3 3 0 0 0-3 2 3 3 0 0 0-3-2H4a1 1 0 0 1-1-1Z" /> */}
            {/* </svg> */}
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Book<span className="text-indigo-600">Shelf</span>
            </h1>
            <p className="text-xs text-gray-400">Your personal library</p>
          </div>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/reading-list" className={linkStyle}>
            Reading List
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
