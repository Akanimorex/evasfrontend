import Link from "next/link"

export function DashboardFooter() {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white">
                  <path
                    d="M9 3L5 7L9 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15 13L19 17L15 21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              A unified digital gateway for health insurance, education savings, and pension services.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Health Insurance
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Education Savings
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Micro Pension
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Airtime & Data
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Consumer Protection
                </Link>
              </li>
            </ul>
          </div>

          {/* Access EVAS */}
          <div>
            <h3 className="font-semibold mb-4">Access EVAS</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Web Dashboard
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Mobile App
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  USSD: *347*8277#
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  WhatsApp
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/70">
          <p>&copy; 2025 EVAS Platform. All rights reserved.</p>
          <p className="mt-1">Registered by NHIA & PenCom</p>
        </div>
      </div>
    </footer>
  )
}
