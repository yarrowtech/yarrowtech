import { useEffect } from "react";

// The home page is static HTML (home4/index.html), so in-app navigation to "/"
// needs a full page load.
export default function HomeRedirect() {
  useEffect(() => {
    const loaded = performance.getEntriesByType("navigation")[0]?.name;
    const { search, hash } = window.location;
    // If the server returned the React app for "/", load the file directly
    // instead of reloading "/" forever.
    const servedHere = loaded && new URL(loaded).pathname === "/";
    window.location.replace(`${servedHere ? "/home4/index.html" : "/"}${search}${hash}`);
  }, []);
  return null;
}
