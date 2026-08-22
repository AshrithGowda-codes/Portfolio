const routes = {
  "/": "home",
  "/about": "about",
  "/projects": "projects",
  "/contact": "contact"
};

const normalizePath = () => {
  const hash = window.location.hash.replace("#", "");
  const path = hash || "/";
  return routes[path] ? path : "/";
};

export const navigate = (path) => {
  const clean = path.startsWith("/") ? path : `/${path.replace(/^#?\/?/, "")}`;
  if (window.location.hash !== `#${clean}`) {
    window.location.hash = `#${clean}`;
  }
};

export const startRouter = (onRouteChange) => {
  const handle = () => {
    const path = normalizePath();
    if (!window.location.hash) {
      window.location.hash = "#/";
    }
    onRouteChange(path);
  };

  window.addEventListener("hashchange", handle);
  handle();
};
