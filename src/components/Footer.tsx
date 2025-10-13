"use client";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* University Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://www.periyaruniversity.ac.in/Need/images/logo.JPG" 
                alt="Periyar University Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="text-lg font-semibold">Periyar University</h3>
                <p className="text-gray-400 text-sm">Department of Computer Science</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Showcasing talented students from our Computer Science, MCA, and Data Science programs. 
              Connect with future tech leaders and innovators.
            </p>
            <div className="text-sm text-gray-400">
              <p>Salem, Tamil Nadu, India</p>
              <p>📧 registrar@periyaruniversity.ac.in</p>
              <p>🌐 www.periyaruniversity.ac.in</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/all" className="text-gray-300 hover:text-white transition-colors">
                  All Students
                </Link>
              </li>
              <li>
                <Link href="/msc-cs" className="text-gray-300 hover:text-white transition-colors">
                  M.Sc Computer Science
                </Link>
              </li>
              <li>
                <Link href="/mca" className="text-gray-300 hover:text-white transition-colors">
                  MCA Program
                </Link>
              </li>
              <li>
                <Link href="/msc-ds" className="text-gray-300 hover:text-white transition-colors">
                  M.Sc Data Science
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://www.periyaruniversity.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  University Website
                </a>
              </li>
              <li>
                <a 
                  href="https://www.periyaruniversity.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Admissions
                </a>
              </li>
              <li>
                <a 
                  href="https://www.periyaruniversity.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Academic Programs
                </a>
              </li>
              <li>
                <a 
                  href="https://www.periyaruniversity.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Placement Cell
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-gray-400">
              <p>&copy; {currentYear} Periyar University. All rights reserved.</p>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-sm text-gray-400">
                Built with ❤️ by <a 
                  href="https://www.udhayaboopathi.me" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  UDHAYABOOPATHI V
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;