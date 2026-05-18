import { SVGProps } from "react";

type IconName =
  | "home" | "building" | "truck" | "route" | "piano" | "box" | "trash"
  | "phone" | "mail" | "menu" | "close" | "chevron" | "star" | "check"
  | "facebook" | "instagram" | "youtube" | "twitter" | "pinterest" | "tiktok"
  | "shield" | "clock" | "dollar" | "users" | "map" | "arrow-right";

export function Icon({ name, className = "w-6 h-6", ...rest }: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  const props = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", ...rest };
  switch (name) {
    case "home": return (<svg {...props}><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>);
    case "building": return (<svg {...props}><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/><path d="M10 21v-4h4v4"/></svg>);
    case "truck": return (<svg {...props}><path d="M1 7h13v10H1z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="6" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>);
    case "route": return (<svg {...props}><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8H10a4 4 0 0 1 0-8h6"/></svg>);
    case "piano": return (<svg {...props}><rect x="3" y="6" width="18" height="14" rx="1"/><path d="M3 13h18M7 13v7M11 13v7M15 13v7M9 13v4M13 13v4M17 13v4"/></svg>);
    case "box": return (<svg {...props}><path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>);
    case "trash": return (<svg {...props}><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/></svg>);
    case "phone": return (<svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
    case "mail": return (<svg {...props}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>);
    case "menu": return (<svg {...props}><path d="M3 6h18M3 12h18M3 18h18"/></svg>);
    case "close": return (<svg {...props}><path d="M18 6L6 18M6 6l12 12"/></svg>);
    case "chevron": return (<svg {...props}><path d="M6 9l6 6 6-6"/></svg>);
    case "star": return (<svg {...props} fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>);
    case "check": return (<svg {...props}><path d="M20 6L9 17l-5-5"/></svg>);
    case "shield": return (<svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>);
    case "clock": return (<svg {...props}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>);
    case "dollar": return (<svg {...props}><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>);
    case "users": return (<svg {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>);
    case "map": return (<svg {...props}><path d="M1 6v16l7-3 8 3 7-3V3l-7 3-8-3-7 3z"/><path d="M8 3v18M16 6v18"/></svg>);
    case "arrow-right": return (<svg {...props}><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
    case "facebook": return (<svg {...props} fill="currentColor" stroke="none"><path d="M22 12a10 10 0 1 0-11.6 9.9V14.9H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12H16l-.4 2.9h-2.2v6.9A10 10 0 0 0 22 12z"/></svg>);
    case "instagram": return (<svg {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>);
    case "youtube": return (<svg {...props} fill="currentColor" stroke="none"><path d="M23 12s0-3.7-.5-5.4a2.8 2.8 0 0 0-2-2C18.7 4 12 4 12 4s-6.7 0-8.5.6a2.8 2.8 0 0 0-2 2C1 8.3 1 12 1 12s0 3.7.5 5.4a2.8 2.8 0 0 0 2 2C5.3 20 12 20 12 20s6.7 0 8.5-.6a2.8 2.8 0 0 0 2-2C23 15.7 23 12 23 12zM10 15.5v-7l6 3.5-6 3.5z"/></svg>);
    case "twitter": return (<svg {...props} fill="currentColor" stroke="none"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
    case "pinterest": return (<svg {...props} fill="currentColor" stroke="none"><path d="M12 0a12 12 0 0 0-4.4 23.2c-.1-1-.2-2.4 0-3.4l1.5-6.5s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.7-1.1 4.2-.3 1.3.6 2.3 1.9 2.3 2.3 0 4-2.4 4-5.9 0-3.1-2.2-5.2-5.4-5.2-3.7 0-5.8 2.7-5.8 5.6 0 1.1.4 2.3 1 3 .1.1.1.2.1.4l-.4 1.4c-.1.2-.2.3-.5.2-1.7-.8-2.7-3.2-2.7-5.2 0-4.2 3.1-8.1 8.8-8.1 4.6 0 8.2 3.3 8.2 7.7 0 4.6-2.9 8.3-6.9 8.3-1.4 0-2.6-.7-3-1.5l-.8 3.1c-.3 1.1-1.1 2.6-1.7 3.5a12 12 0 1 0 3.7-23.2z"/></svg>);
    case "tiktok": return (<svg {...props} fill="currentColor" stroke="none"><path d="M19.6 6.3a4.8 4.8 0 0 1-3.4-1.6V16a6 6 0 1 1-6-6c.3 0 .7 0 1 .1V13a3 3 0 1 0 2 2.8V2h2.8a4.8 4.8 0 0 0 4.8 4.3v3z"/></svg>);
    default: return null;
  }
}
