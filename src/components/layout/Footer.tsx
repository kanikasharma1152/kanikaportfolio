import { Link } from "react-router-dom";
import { Github, Linkedin, Instagram, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/kanikasharma1152", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/kanika-sharma-5002b6315/", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/kanika__0622", label: "Instagram" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-border/50">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="text-3xl font-bold font-heading gradient-text">
              Kanika
            </Link>
            <p className="text-muted-foreground mt-4 max-w-xs">
              Data Science Specialist & Web Designer crafting beautiful digital experiences.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <nav className="flex flex-col gap-3">
              {["Home", "About", "Projects", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                >
                  {link}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Get in Touch</h3>
            <a
              href="mailto:kanikasharma.ds06@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              kanikasharma.ds06@gmail.com
            </a>
            <div className="mt-6">
              <Link to="/contact" className="btn-outline text-sm">
                Let's Work Together
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Kanika. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted with ❤️ for amazing clients
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
