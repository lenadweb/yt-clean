import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '../../..');
const manifest = JSON.parse(
    readFileSync(path.join(root, 'src/manifest.json'), 'utf8')
);
const permissions = readFileSync(
    path.join(root, 'store/permissions.md'),
    'utf8'
);
const listing = readFileSync(path.join(root, 'store/listing.md'), 'utf8');
const localesDir = path.join(root, 'src/_locales');

const EXPECTED_LOCALE_COUNT = 55;
const CHROME_NAME_MAX = 75;
const CHROME_SHORT_DESCRIPTION_MAX = 132;
const CHROME_DESCRIPTION_MAX = 16000;
const legacySearchPhrases = /\b(?:YouTube Cleaner|Clear YouTube)\b|\(clear\)/i;
const sidebarServiceList =
    /YouTube Premium[,،]\s*YouTube Music[,،]\s*YouTube Kids/i;

const storeListingHeadings = [
    'Name',
    'Short Description',
    'Full Description',
    'Single Purpose',
];

const storeSection = (markdown: string, heading: string): string => {
    const lines = markdown.split('\n');
    const start = lines.findIndex((line) => line.trim() === `## ${heading}`);
    if (start === -1) return '';
    const end = lines.findIndex(
        (line, index) => index > start && line.startsWith('## ')
    );
    return lines
        .slice(start + 1, end === -1 ? undefined : end)
        .join('\n')
        .trim();
};

const locales = readdirSync(localesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

describe('Chrome Web Store manifest and permissions', () => {
    it('uses localized manifest fields and documents every permission', () => {
        expect(manifest.name).toBe('__MSG_appName__');
        expect(manifest.description).toBe('__MSG_appDescription__');
        expect(manifest.default_locale).toBe('en');

        for (const permission of manifest.permissions) {
            expect(permissions).toMatch(new RegExp(`^## ${permission}$`, 'm'));
        }
        expect(permissions).toMatch(/^## content script$/m);
        expect(permissions).toMatch(/^## web accessible resources$/m);
        expect(permissions).toMatch(/^## commands$/m);
        expect(existsSync(path.join(root, 'store/privacy-policy.md'))).toBe(
            true
        );
    });

    it('includes all Chrome Web Store locales with all manifest message keys', () => {
        expect(locales.length).toBe(EXPECTED_LOCALE_COUNT);
        expect(locales).toContain('en');
        expect(locales).toContain('en_GB');

        const referenced = [
            ...JSON.stringify(manifest).matchAll(/__MSG_(\w+)__/g),
        ].map((match) => match[1]);
        const enMessages = JSON.parse(
            readFileSync(path.join(localesDir, 'en/messages.json'), 'utf8')
        );

        for (const key of referenced) {
            expect(key in enMessages).toBe(true);
        }
    });
});

describe('Chrome Web Store listing copy', () => {
    it('keeps the canonical listing complete and within Chrome limits', () => {
        for (const heading of storeListingHeadings) {
            expect(storeSection(listing, heading)).not.toBe('');
        }
        expect(storeSection(listing, 'Name').length).toBeLessThanOrEqual(
            CHROME_NAME_MAX
        );
        expect(
            storeSection(listing, 'Short Description').length
        ).toBeLessThanOrEqual(CHROME_SHORT_DESCRIPTION_MAX);
        expect(storeSection(listing, 'Keywords')).toBe('');
    });

    it('keeps the English messages aligned with the canonical listing', () => {
        const messages = JSON.parse(
            readFileSync(path.join(localesDir, 'en/messages.json'), 'utf8')
        );

        expect(messages.appName.message).toBe(storeSection(listing, 'Name'));
        expect(messages.appDescription.message).toBe(
            storeSection(listing, 'Short Description')
        );
    });

    it.each(locales)(
        'store/%s/description.md stays within Chrome limits and omits the old keyword lists',
        (locale) => {
            const descriptionPath = path.join(
                root,
                'store',
                locale,
                'description.md'
            );
            expect(existsSync(descriptionPath)).toBe(true);

            const description = readFileSync(descriptionPath, 'utf8').trim();
            expect(description).not.toBe('');
            expect(description.length).toBeLessThanOrEqual(
                CHROME_DESCRIPTION_MAX
            );
            expect(storeSection(description, 'Full Description')).toBe('');
            expect(description).not.toMatch(legacySearchPhrases);
            expect(description).not.toMatch(sidebarServiceList);
        }
    );

    it.each(locales)(
        'src/_locales/%s/messages.json keeps name and summary within Chrome limits',
        (locale) => {
            const messages = JSON.parse(
                readFileSync(
                    path.join(localesDir, locale, 'messages.json'),
                    'utf8'
                )
            );
            expect(messages.appName.message.length).toBeGreaterThan(0);
            expect(messages.appName.message.length).toBeLessThanOrEqual(
                CHROME_NAME_MAX
            );
            expect(messages.appDescription.message.length).toBeGreaterThan(0);
            expect(messages.appDescription.message.length).toBeLessThanOrEqual(
                CHROME_SHORT_DESCRIPTION_MAX
            );
            expect(
                messages.appName.message.match(/YouTube Clean/g)
            ).toHaveLength(1);
            expect(messages.appName.message).not.toMatch(legacySearchPhrases);
            expect(messages.appDescription.message).not.toMatch(
                legacySearchPhrases
            );
        }
    );
});
