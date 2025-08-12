import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-green-100 p-6 text-center text-gray-600">
      <div className="flex flex-col items-center space-y-2">
        <img src={logo} alt="Logo JASANAS" className="h-8 w-auto" />
        <p>© {new Date().getFullYear()} JASANAS - Officina del Benessere</p>
        <p className="text-sm">All rights reserved</p>
      </div>
    </footer>
  );
}
