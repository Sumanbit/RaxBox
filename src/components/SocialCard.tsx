import { LucideIcon } from 'lucide-react';

interface SocialCardProps {
  icon: LucideIcon;
  title: string;
  link: string;
  bgColor: string;
  hoverColor: string;
}

export default function SocialCard({ icon: Icon, title, link, bgColor, hoverColor }: SocialCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-4 p-5 rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${bgColor} ${hoverColor} group`}
    >
      <div className="flex-shrink-0 bg-white/20 p-3 rounded-lg group-hover:bg-white/30 transition-colors">
        <Icon size={28} className="text-white" strokeWidth={2} />
      </div>
      <div className="text-left">
        <p className="text-white font-semibold text-lg">{title}</p>
      </div>
    </a>
  );
}
