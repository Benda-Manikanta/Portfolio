import React from 'react';
import { Github, Instagram, Linkedin, Network } from 'lucide-react';
import { SocialPlatformId } from '../../types/portfolio';

interface SocialProfileIconProps {
  id: SocialPlatformId;
  size?: number;
  className?: string;
}

const SocialProfileIcon: React.FC<SocialProfileIconProps> = ({
  id,
  size = 18,
  className = '',
}) => {
  switch (id) {
    case 'linkedin':
      return <Linkedin size={size} strokeWidth={1.75} className={className} />;
    case 'github':
      return <Github size={size} strokeWidth={1.75} className={className} />;
    case 'instagram':
      return <Instagram size={size} strokeWidth={1.75} className={className} />;
    case 'tg10x':
      return <Network size={size} strokeWidth={1.75} className={className} />;
  }
};

export default SocialProfileIcon;
