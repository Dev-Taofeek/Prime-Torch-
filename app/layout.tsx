import "@fontsource-variable/fraunces";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
export const metadata = { title: "Prime Torch | Nursery, Primary and Secondary School", description: "Prime Torch school website and portal demonstration." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
