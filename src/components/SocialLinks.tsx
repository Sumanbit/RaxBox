import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import SocialCard from './SocialCard';

export default function SocialLinks() {
  const socialLinks = [
    {
      icon: Instagram,
      title: 'Follow us on Instagram',
      link: 'https://www.instagram.com/raxbox_?igsh=ODRlM3FwdnR5Z3J6',
      bgColor: 'bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500',
      hoverColor: 'hover:from-purple-700 hover:via-pink-700 hover:to-orange-600'
    },
    {
      icon: Facebook,
      title: 'Connect with us on Facebook',
      link: 'https://www.facebook.com/profile.php?id=61581794078538&rdid=zQVY9n2yjuwSx1Sn&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1VZ51yzRwR%2F#',
      bgColor: 'bg-gradient-to-r from-blue-600 to-blue-700',
      hoverColor: 'hover:from-blue-700 hover:to-blue-800'
    },
    {
      icon: MessageCircle,
      title: 'Chat with us on WhatsApp',
      link: 'https://wa.me/9181000 24603?text=Hello%20RaxBox,%20I%20want%20to%20book%20catering.',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    }
  ];

  return (
    <section className="px-6 py-12 max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-red-900 text-center mb-8">
        Connect With Us
      </h2>
      <div className="space-y-4">
        {socialLinks.map((social, index) => (
          <SocialCard
            key={index}
            icon={social.icon}
            title={social.title}
            link={social.link}
            bgColor={social.bgColor}
            hoverColor={social.hoverColor}
          />
        ))}
      </div>
    </section>
  );
}
