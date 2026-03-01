import { Outlet, Link, useLocation } from "react-router";
import { Button } from "./ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export default function Layout() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Admission", href: "/admission" },
    { name: "Academics", href: "/academics" },
    { name: "Student Life", href: "/student-life" },
    { name: "Campus", href: "/campus" },
    { name: "Affiliation", href: "/affiliation" },
    { name: "Pricing", href: "/pricing" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground text-xl font-bold">SCH</span>
              </div>
              <span className="text-xl font-bold hidden sm:inline-block">School Digital Ecosystem</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm transition-colors ${
                    location.pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent/10"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>

              <div className="hidden sm:flex space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/admin">Admin Login</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/parent/login">Parent Login</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/student">Student Login</Link>
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t">
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm transition-colors ${
                    location.pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent/10"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col sm:hidden space-y-2 pt-2 border-t">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/admin">Admin Login</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/student">Student Login</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <h3 className="text-lg mb-4">About SCH</h3>
              <p className="text-sm text-primary-foreground/80">
                Leading educational institution providing quality education from Nursery to Class 12th.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/admission" className="hover:text-accent transition-colors">
                    Admission
                  </Link>
                </li>
                <li>
                  <Link to="/academics" className="hover:text-accent transition-colors">
                    Academics
                  </Link>
                </li>
                <li>
                  <Link to="/results" className="hover:text-accent transition-colors">
                    Results
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-accent transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Email: info@sch.edu</li>
                <li>Phone: +91 1234567890</li>
                <li>Address: SCH Campus, Education City</li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-lg mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-accent transition-colors">
                  Facebook
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  Twitter
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
            <p>&copy; 2026 SCH Digital Ecosystem. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}