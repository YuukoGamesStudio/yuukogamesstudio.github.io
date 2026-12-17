export interface Social {
  text: string;
  icon: string;
  url: string;
}

export const SOCIALS: Social[] = [
  { text: 'Twitter', icon: '/assets/img/socials/x.svg', url: 'https://twitter.com/YuukoGames' },
  { text: 'Twitch', icon: '/assets/img/socials/twitch.svg', url: 'https://www.twitch.tv/YuukoGamesStudio' },
  { text: 'Itch.io', icon: '/assets/img/socials/itch-io.svg', url: 'https://yuukogames.itch.io' },
  { text: 'Instagram', icon: '/assets/img/socials/instagram.svg', url: 'https://www.instagram.com/yuukogamesstudio' },
  {
    text: 'LinkedIn',
    icon: '/assets/img/socials/linkedin.svg',
    url: 'https://www.linkedin.com/company/yuuko-games-studio',
  },
];
