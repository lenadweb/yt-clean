const fs = require('fs');
const path = require('path');

const CWS_LOCALES = new Set([
    'am',
    'ar',
    'bg',
    'bn',
    'ca',
    'cs',
    'da',
    'de',
    'el',
    'en',
    'en_AU',
    'en_GB',
    'en_US',
    'es',
    'es_419',
    'et',
    'fa',
    'fi',
    'fil',
    'fr',
    'gu',
    'he',
    'hi',
    'hr',
    'hu',
    'id',
    'it',
    'ja',
    'kn',
    'ko',
    'lt',
    'lv',
    'ml',
    'mr',
    'ms',
    'nl',
    'no',
    'pl',
    'pt_BR',
    'pt_PT',
    'ro',
    'ru',
    'sk',
    'sl',
    'sr',
    'sv',
    'sw',
    'ta',
    'te',
    'th',
    'tr',
    'uk',
    'vi',
    'zh_CN',
    'zh_TW',
]);

const LIMITS = {
    appName: 75,
    appDescription: 132,
    storeMin: 1200,
    storeMax: 16000,
};

const REQUIRED_KEYS = ['appName', 'appDescription', 'actionTitle'];

const rootDir = path.resolve(__dirname, '..');
const localesDir = path.join(rootDir, 'src', '_locales');
const storeDir = path.join(rootDir, 'store');

const listDirs = (dir) =>
    fs
        .readdirSync(dir, { withFileTypes: true })
        .filter(
            (entry) =>
                entry.isDirectory() &&
                entry.name !== 'assets' &&
                entry.name !== 'promo'
        )
        .map((entry) => entry.name)
        .sort();

const localeDirs = listDirs(localesDir);
const storeLocaleDirs = listDirs(storeDir);

const errors = [];

for (const locale of localeDirs) {
    if (!CWS_LOCALES.has(locale)) {
        errors.push(`Unsupported CWS locale in src/_locales: ${locale}`);
    }
    if (!storeLocaleDirs.includes(locale)) {
        errors.push(`Missing store/${locale}/description.md`);
    }
}

for (const locale of storeLocaleDirs) {
    if (!CWS_LOCALES.has(locale)) {
        errors.push(`Unsupported CWS locale in store/: ${locale}`);
    }
    if (!localeDirs.includes(locale)) {
        errors.push(`Missing src/_locales/${locale}/messages.json`);
    }
}

for (const locale of localeDirs) {
    const messagesPath = path.join(localesDir, locale, 'messages.json');
    if (!fs.existsSync(messagesPath)) {
        errors.push(`Missing file: ${messagesPath}`);
        continue;
    }

    let data;
    try {
        data = JSON.parse(fs.readFileSync(messagesPath, 'utf8'));
    } catch (err) {
        errors.push(`Invalid JSON in ${messagesPath}: ${err.message}`);
        continue;
    }

    for (const key of REQUIRED_KEYS) {
        const message = data?.[key]?.message;
        if (typeof message !== 'string' || message.trim().length === 0) {
            errors.push(`Missing or empty "${key}" in ${locale}/messages.json`);
        }
    }

    const nameLen = data?.appName?.message?.length ?? 0;
    const descLen = data?.appDescription?.message?.length ?? 0;

    if (nameLen > LIMITS.appName) {
        errors.push(
            `${locale}: appName is ${nameLen} chars (max ${LIMITS.appName})`
        );
    }
    if (descLen > LIMITS.appDescription) {
        errors.push(
            `${locale}: appDescription is ${descLen} chars (max ${LIMITS.appDescription})`
        );
    }

    const storePath = path.join(storeDir, locale, 'description.md');
    if (fs.existsSync(storePath)) {
        const text = fs.readFileSync(storePath, 'utf8').trim();
        if (text.length < LIMITS.storeMin) {
            errors.push(
                `${locale}: store description too short (${text.length} chars, min ${LIMITS.storeMin})`
            );
        }
        if (text.length > LIMITS.storeMax) {
            errors.push(
                `${locale}: store description too long (${text.length} chars, max ${LIMITS.storeMax})`
            );
        }
        if (/\*\*|```|^#{1,6}\s|\]\(https?:\/\//m.test(text)) {
            errors.push(
                `${locale}: store description contains raw Markdown syntax`
            );
        }
        if (/^(keywords|tags)\s*:/im.test(text)) {
            errors.push(
                `${locale}: store description contains spammy Keywords/Tags line`
            );
        }
    }
}

if (errors.length > 0) {
    console.error('Store locale validation failed:');
    for (const err of errors) {
        console.error(`  - ${err}`);
    }
    process.exit(1);
}

console.log(
    `Validated ${localeDirs.length} Chrome Web Store locales successfully.`
);
