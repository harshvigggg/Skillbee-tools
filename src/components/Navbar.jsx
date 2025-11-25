import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-blue-600">
        Skillbee Toolkit
      </Link>

      <div className="flex gap-6 text-gray-700 font-medium">
        <Link to="/evaluate">Profile Match</Link>
        <Link to="/salary">Salary Calculator</Link>
        <Link to="/visa">Visa Checker</Link>
        <Link to="/timeline">Timeline</Link>
        <Link to="/fomo">FOMO Live</Link>
        <Link to="/emi">EMI Checker</Link>
      </div>
    </nav>
  );
}
