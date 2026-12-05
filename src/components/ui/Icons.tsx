/** One icon family: 24px grid, 1.75 stroke, round caps. */
import type { SVGProps } from "react";

function Icon({ children, ...p }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      {children}
    </svg>
  );
}

export const ArrowRight = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const Search = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></Icon>;
export const Menu = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
export const Close = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const List = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></Icon>;
export const Check = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>;
export const Coffee = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5V9zM17 10h1.5a2.5 2.5 0 010 5H17M8 3v2M12 3v2" /></Icon>;
export const Bread = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M5 11c-1.5-.5-2-2-1.5-3.5C4.3 5.5 7 4.5 12 4.5s7.700 1 8.500 3c.5 1.500 0 3-1.500 3.500V18a1.500 1.500 0 01-1.500 1.500h-11A1.500 1.500 0 015 18v-7z" /></Icon>;
export const Fork = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 21V3c-2.500 1-4 4-4 8h4" /></Icon>;
export const Store = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 9l1.500-5h13L20 9M4 9v10h16V9M4 9c0 1.700 1.300 3 3 3s3-1.300 3-3c0 1.700 1.300 3 3 3s3-1.300 3-3c0 1.700.9 3 3 3M9.500 19v-4.500h5V19" /></Icon>;
export const Chat = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 5h16v11H9l-5 4V5z" /></Icon>;
export const Truck = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a1.500 1.500 0 100-3 1.500 1.500 0 000 3zM17 19a1.500 1.500 0 100-3 1.500 1.500 0 000 3z" /></Icon>;
export const Shield = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M12 3l8 3v6c0 4.500-3.400 8-8 9-4.600-1-8-4.500-8-9V6l8-3zM9 12l2.200 2.200L15.500 10" /></Icon>;
export const Wallet = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 7h14a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V7zm0 0V6a2 2 0 012-2h10M16 14h.01" /></Icon>;
export const Repeat = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4" /></Icon>;
export const Trash = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Icon>;
export const Filter = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M4 5h16l-6 8v6l-4-2v-4L4 5z" /></Icon>;
export const Info = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></Icon>;
export const Alert = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M12 4l9 16H3L12 4zM12 10v4M12 17h.01" /></Icon>;
export const Upload = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4" /></Icon>;
export const Clipboard = (p: SVGProps<SVGSVGElement>) => <Icon {...p}><path d="M9 4h6v3H9zM7 5.500H5v15h14v-15h-2M9 12h6M9 16h4" /></Icon>;
