import { site } from '../config/site';
import { identities } from '../identities';

/** Preset da identidade + ajustes de `site.theme`. */
const base = identities[site.identity];
const o = site.theme ?? {};
export const theme = {
  ...base,
  ...o,
  colors: { ...base.colors, ...o.colors },
  fonts: { ...base.fonts, ...o.fonts },
};
