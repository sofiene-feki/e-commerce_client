import { route } from "@react-router/dev/routes";

export default [
  route("/", "./pages/home.jsx"),
  route("/shop", "./pages/shop.jsx"),
  route("/about", "./pages/about.jsx"),
  route("/contact", "./pages/contact.jsx"),
  route("*?", "catchall.jsx"), // must be last!
];
