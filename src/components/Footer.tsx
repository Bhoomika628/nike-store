export default function Footer() {
  return (
    <footer className="bg-[#bfe2ff] py-12 px-4 mt-16 text-gray-700">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Row - Logo, Follow Us, Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company/Logo and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">E</span>
              </div>
              <span className="text-xl font-bold text-gray-900">E-Comm</span>
            </div>
            <p className="text-gray-600 text-sm">
              Lorem Ipsum is simply dummy text of the 
              printing and typesetting industry. Lorem
              Ipsum has been the industry's standard
              dummy text ever since the 1500s,when
              an unknown printer.
            </p>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold mb-2 text-gray-900">Follow Us</h4>
            <p className="text-gray-600 text-sm mb-2">
              Since the 1500s, when an unknown printer took a galley of type and scrambled.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-600 hover:text-blue-800">
                {/* Facebook */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                  <path d="M22.675 0h-21.35C.597 0 0 .597..."></path>
                </svg>
              </a>
              <a href="#" className="text-blue-400 hover:text-blue-600">
                {/* Twitter */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                  <path d="M23.954 4.569c-..."></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold mb-2 text-gray-900">Contact Us</h4>
            <p className="text-gray-600 text-sm">
              E-Comm, 4578 Marmora Road,<br />
              Glasgow D04 89GR
            </p>
          </div>
        </div>

        {/* Bottom Row - Info Sections */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold mb-3 text-gray-900">Information</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-500">About Us</a></li>
              <li><a href="#" className="hover:text-blue-500">Information</a></li>
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-900">Service</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-500">About Us</a></li>
              <li><a href="#" className="hover:text-blue-500">Information</a></li>
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-900">My Account</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-500">About Us</a></li>
              <li><a href="#" className="hover:text-blue-500">Information</a></li>
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-gray-900">Our Offers</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-blue-500">About Us</a></li>
              <li><a href="#" className="hover:text-blue-500">Information</a></li>
              <li><a href="#" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom - Address & Cards */}
        <div className="mt-8 border-t pt-4 border-blue-200 flex flex-col md:flex-row items-center justify-between text-sm">
          <span className="text-gray-200 mb-3 md:mb-0">
            © 2025 E-commerce theme by www.themefresco.com
          </span>
          <div className="flex space-x-2">
            <img src="public/images/Amex.png" alt="Amex" className="h-6"  />
            <img src="public/images/Mastercard.png" alt="Mastercard" className="h-6" />
            <img src="public/images/Paypal.png" alt="Paypal" className="h-6" />
            <img src="public/images/Visa.png" alt="Visa" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  );
}
