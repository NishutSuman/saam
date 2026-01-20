import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import siteConfig from '../config/siteConfig';

export default function Footer() {
  const socialIcons = {
    facebook: FaFacebookF,
    twitter: FaTwitter,
    instagram: FaInstagram,
    linkedin: FaLinkedinIn,
    youtube: FaYoutube,
  };

  const activeSocials = Object.entries(siteConfig.social).filter(([_, url]) => url);

  return (
    <footer className="bg-secondary-custom border-t border-custom">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden flex items-center justify-center bg-white dark:bg-white/10 dark:backdrop-blur-sm p-1 flex-shrink-0">
                <img
                  src={siteConfig.logo}
                  alt={siteConfig.logoAlt}
                  className="h-full w-full object-contain dark:brightness-110 dark:contrast-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-base font-bold gradient-text leading-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-secondary-custom text-sm mb-4">
              {siteConfig.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {activeSocials.map(([platform, url]) => {
                const Icon = socialIcons[platform];
                return Icon ? (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-tertiary-custom text-secondary-custom hover:bg-blue-600 hover:text-white transition-all duration-200"
                    aria-label={platform}
                  >
                    <Icon size={18} />
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-primary-custom mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {siteConfig.footerLinks.quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-secondary-custom hover:text-blue-500 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-primary-custom mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              {siteConfig.footerLinks.resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-secondary-custom hover:text-blue-500 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-primary-custom mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-secondary-custom">
                <HiMail className="text-blue-500 mt-0.5 flex-shrink-0" size={18} />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-blue-500 transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-secondary-custom">
                <HiPhone className="text-blue-500 mt-0.5 flex-shrink-0" size={18} />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-blue-500 transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-secondary-custom">
                <HiLocationMarker className="text-blue-500 mt-0.5 flex-shrink-0" size={18} />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-custom">
              &copy; {siteConfig.copyright.year} {siteConfig.name}. {siteConfig.copyright.text}
            </p>
            <p className="text-sm text-muted-custom">
              Made with love for our alumni community
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
