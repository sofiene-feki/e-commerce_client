import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import HeaderBottom from "./components/header/HeaderBottom";

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>My App</title>
        <Meta />
        <Links />
      </head>
      <body>
        <Header />
        <HeaderBottom />
        <main className="min-h-[80vh]">{children}</main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
