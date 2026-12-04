// Files in public/ are served under the site's base path (/personal-portfolio/).
export const asset = (path) => import.meta.env.BASE_URL + path
