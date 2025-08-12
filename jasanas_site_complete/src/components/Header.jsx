import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Logo JASANAS" className="h-10 w-auto" />
          <span className="text-xl font-bold text-green-700">JASANAS</span>
        </Link>
        <nav className="space-x-6 font-medium">
          <Link to="/services" className="hover:text-green-600">Our Services</Link>
          <Link to="/about" className="hover:text-green-600">About Us</Link>
          <Link to="/testimonials" className="hover:text-green-600">Testimonials</Link>
          <Link to="/contact" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">Book Your Free Trial</Link>
        </nav>
      </div>
    </header>
  );
}
