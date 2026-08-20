export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10.5 9.3v5.4l4.8-2.7-4.8-2.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SpotifyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M7 10.2c3.4-1 7.2-.6 10 1.1M7.6 13.4c2.8-.8 5.9-.5 8.2.9M8.2 16.4c2.3-.6 4.8-.4 6.7.7" strokeLinecap="round" />
    </svg>
  );
}

export function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M13.6 21v-6.6h2.2l.3-2.6h-2.5V9.9c0-.75.2-1.26 1.28-1.26H16V6.35A17 17 0 0 0 14.1 6.25c-1.9 0-3.2 1.15-3.2 3.27v1.82H8.7v2.6h2.2V21" />
    </svg>
  );
}

export const socialIcons: Record<string, (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  spotify: SpotifyIcon,
  facebook: FacebookIcon,
};
