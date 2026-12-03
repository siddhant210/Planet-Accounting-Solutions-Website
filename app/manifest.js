// Web app manifest: name and icon used when the site is saved to a phone's home screen.
export default function manifest() {
  return {
    name: "Planet Accounting Solutions",
    short_name: "Planet",
    description: "Authorised 5 Star Tally Partner in Navi Mumbai",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f8f7",
    theme_color: "#287a73",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
