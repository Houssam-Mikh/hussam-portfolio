import React from 'react';

const paths = {
  download: <><path d="M12 3v11m-4-4 4 4 4-4M4 15v5h16v-5"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  screen: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M5 6.5h.5m2 0H8m-2 7h5m-5 3h9"/></>,
  api: <><path d="M8 5H6v4c0 2-1 3-3 3 2 0 3 1 3 3v4h2m8-14h2v4c0 2 1 3 3 3-2 0-3 1-3 3v4h-2m-3-10-2 6"/></>,
  cloud: <><path d="M6.2 18.5a4.5 4.5 0 0 1-.8-8.9 6.5 6.5 0 0 1 12.1-2 5.6 5.6 0 0 1 .6 10.9Z"/></>,
  chat: <><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H10l-6 4v-4H3V5a1 1 0 0 1 1-1Z"/><path d="M7 9h10M7 12h6"/></>,
  bridge: <><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3m-11-5h4v4h-4z"/></>,
  services: <><rect x="3" y="4" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M6 7.5h2m-2 10h2m6-10h4m-4 10h4"/></>,
  code: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-3 18"/></>,
};
export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none"
         stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
