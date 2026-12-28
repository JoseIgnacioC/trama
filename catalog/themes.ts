/** The contract values of each app, to see the elements with their themes. */
export const THEMES = {
  Filum: { "--tr-font-ui": '"IBM Plex Sans", sans-serif', "--tr-base-hue": "215", "--tr-base-chroma": "0.022", "--tr-accent-hue": "283", "--tr-accent-chroma": "0.19", "--tr-cool-hue": "210", "--tr-warm-hue": "65" },
  FinPlan: { "--tr-font-ui": '"Inter", sans-serif', "--tr-base-hue": "92", "--tr-base-chroma": "0.009", "--tr-accent-hue": "253", "--tr-accent-chroma": "0.13", "--tr-cool-hue": "152", "--tr-warm-hue": "25" },
  Hogar: { "--tr-font-ui": '"Inter", sans-serif', "--tr-base-hue": "92", "--tr-base-chroma": "0.009", "--tr-accent-hue": "155", "--tr-accent-chroma": "0.11", "--tr-cool-hue": "152", "--tr-warm-hue": "25" },
} as const;

export type ThemeName = keyof typeof THEMES;
