export const BASE_ATTR_PREFIX = 'cln-yt-cust';

export const SETTINGS_CACHE_KEY = '__yt_clean_settings__';

export const TOGGLE_EXTENSION_COMMAND = 'toggle-extension';
export const EXTENSION_ENABLED_BY_DEFAULT = true;

export const UrlRegExps = {
    Home: /^https:\/\/(www\.)?youtube\.com\/?(\?[^#]*)?(#.*)?$/,
    Shorts: /^https:\/\/(www\.)?youtube\.com\/shorts\/[^/?#]+/,
    Watch: /^https:\/\/(www\.)?youtube\.com\/watch\?(?:[^&#]*&)*v=[^&#]+(?:[&#]|$)/,
    Channel:
        /^https:\/\/(www\.)?youtube\.com\/(?:@[^/?#]+|(?:c|channel|user)\/[^/?#]+)(?:[/?#]|$)/,
    Search: /^https:\/\/(www\.)?youtube\.com\/results\?(?:[^&#]*&)*search_query=[^&#]+(?:[&#]|$)/,
    Subscriptions:
        /^https:\/\/(www\.)?youtube\.com\/feed\/subscriptions\/?(\?[^#]*)?(#.*)?$/,
} as const;

export const GEMINI_ICON_PATH =
    'M480-80q0-83-31.5-156T363-363q-54-54-127-85.5T80-480q83 0 156-31.5T363-597q54-54 85.5-127T480-880q0 83 31.5 156T597-597q54 54 127 85.5T880-480q-83 0-156 31.5T597-363q-54 54-85.5 127T480-80Z';

export const MEMBERS_ONLY_ICON_PATHS = [
    'M6 .5a5.5 5.5 0 100 11 5.5 5.5 0 000-11Zm.27 2.045.906 1.837 2.027.295a.3.3 0 01.166.511l-1.467 1.43.346 2.019a.3.3 0 01-.435.316L6 8l-1.813.953a.3.3 0 01-.435-.316l.346-2.019-1.467-1.43a.3.3 0 01.166-.511l2.027-.295.907-1.837a.3.3 0 01.539 0Z',
    'M6 11.5a5.5 5.5 0 100-11 5.5 5.5 0 000 11Zm1.058-6.956L6 2 4.942 4.544l-2.746.22 2.092 1.792-.64 2.68L6 7.8l2.351 1.436-.64-2.68 2.093-1.792-2.746-.22Z',
];

export const COMPONENT_NAMES = ['PlaybackSpeed'] as const;

export type ComponentName = (typeof COMPONENT_NAMES)[number];
