// Module « @site-actif/fonts » : niches/<site>/fonts.ts du site choisi par NEXT_PUBLIC_SITE (alias de next.config.ts).
// Chaque fonts.ts doit exporter ces 3 polices (vérifié par tests/unit/modele.test.ts).
declare module '@site-actif/fonts' {
  type Police = { className: string; variable: string; style: { fontFamily: string } }
  export const fontDisplay: Police
  export const fontPrimary: Police
  export const fontMono: Police
}

// Module « @site-actif/menu » : niches/<site>/menu.ts (menu de secours et pied de page, seulement des pages servies).
declare module '@site-actif/menu' {
  export const MENU_V2: import('./types').MenuGroup[]
  export const FOOTER_V2: import('./types').LienMenu[]
  export const PIED_V2: import('./types').PiedDePage
}

// Module « @site-actif/niche » : niches/<site>/index.ts du site construit (alias « @/niches » → niches/actif.ts).
declare module '@site-actif/niche' {
  const exports: Record<string, unknown>
  export = exports
}
