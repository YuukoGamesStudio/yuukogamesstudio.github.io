export interface Social {
  text: string;
  icon: string;
  url: string;
}

export const SOCIALS: Social[] = [
  { text: 'Itch.io', icon: '/assets/img/socials/itch-io.svg', url: 'https://yuukogames.itch.io' },
  {
    text: 'LinkedIn',
    icon: '/assets/img/socials/linkedin.svg',
    url: 'https://www.linkedin.com/company/yuuko-games-studio',
  },
  { text: 'Instagram', icon: '/assets/img/socials/instagram.svg', url: 'https://www.instagram.com/yuukogamesstudio' },
  { text: 'Twitch', icon: '/assets/img/socials/twitch.svg', url: 'https://www.twitch.tv/YuukoGamesStudio' },
  { text: 'X', icon: '/assets/img/socials/x.svg', url: 'https://x.com/YuukoGames' },
];
