// This generates theme variables in the correct shape for the UI
import darkThemeVars from './themes/dark';
import lightThemeVars from './themes/light';
import type { ThemeVars, ThemeVarsPartial } from './types';
import { getPreferredColorScheme } from './utils';

interface Themes {
  light: ThemeVars;
  dark: ThemeVars;
  normal: ThemeVars;
}

const themesBase: Omit<Themes, 'normal'> = {
  light: lightThemeVars,
  dark: darkThemeVars,
};

export const themes: Themes = {
  ...themesBase,
  // Keep `normal` value-equal to the preferred base theme while preserving reference identity.
  normal: { ...themesBase[getPreferredColorScheme()] },
};

interface Rest {
  [key: string]: unknown;
}

export const create = (
  vars: ThemeVarsPartial = {},
  rest?: Rest
): ThemeVars => {
  const preferredColorScheme = getPreferredColorScheme();
  const inherit: ThemeVars = {
    // We always inherit the preferred color scheme.
    ...themes[preferredColorScheme],
    // And then the declared theme base if it exists.
    ...(themes[vars.base] || {}),
    // And then the actual theme content.
    ...vars,
    // If no theme base was declared, we declare the preferred color scheme as the base.
    base: themes[vars.base] ? vars.base : preferredColorScheme,
  };
  return {
    ...rest,
    ...inherit,
    barSelectedColor: vars.barSelectedColor || inherit.colorSecondary,
  };
};
