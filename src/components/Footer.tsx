'use client';
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">SM Interior Ply & Decor</h3>
            <p className="text-sm">Leading provider of premium interior design and decor solutions in Dhanbad. Gold building, LINE bypass road, near Sadhana hospital, CCWO Colony, Dhanbad, Jharkhand 826001</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-amber-400">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-400">Services</a></li>
              <li><a href="#contact" className="hover:text-amber-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <p className="text-sm mb-2">📞 +91 81027 41515</p>
            <p className="text-sm mb-2">📍 Gold building, LINE bypass road<br />near Sadhana hospital, CCWO Colony<br />Dhanbad, Jharkhand 826001</p>
            <p className="text-sm">🕐 Mon-Sun: 10am - 8pm</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm">
          <p>© {year} SM Interior Ply & Decor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
