// Donation channels — replace PLACEHOLDER values before deploying.

export const links = [
    {
        link: "https://github.com/RayhanHamada",
        logo: "github/github-original",
    },
    {
        link: "https://www.linkedin.com/in/muhammad-rayhan-hamada-budiman-033021194/",
        logo: "linkedin/linkedin-original",
    },
].map((e) => ({
    ...e,
    logo: `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${e.logo}.svg`,
}));

export const CVURL =
    "https://1drv.ms/b/c/f11c1b7853061089/ESgzleqbZT1KogRIVAJc6tIBhEtLtBX2qw875pkns8PQpg?e=atlkiw";

export const markdownResumeURL =
    "https://raw.githubusercontent.com/RayhanHamada/me/main/packages/resume/readme.md";

export const avatarURL = "https://avatars.githubusercontent.com/u/40117807?v=4";

export const cvEmbedURL =
    "https://1drv.ms/b/c/f11c1b7853061089/IQQoM5Xqm2U9SqIESFQCXOrSARl3GEf7-Y0FvKjx3wrxFcQ";

export interface LinkChannel {
    kind: "link";
    name: string;
    url: string;
    blurb: string;
}

export interface AddressChannel {
    kind: "address";
    name: string;
    symbol: "BTC" | "ETH" | "SOL";
    glyph: string;
    address: string;
    blurb: string;
}

export type DonationChannel = LinkChannel | AddressChannel;

export const DONATION_CHANNELS: DonationChannel[] = [
    {
        blurb: "Recurring support, right where the code lives",
        kind: "link",
        name: "GitHub Sponsors",
        url: "https://github.com/sponsors/RayhanHamada",
    },
    {
        blurb: "Buy me a coffee, no account needed",
        kind: "link",
        name: "Ko-fi",
        // PLACEHOLDER: swap with your real Ko-fi page
        url: "https://ko-fi.com/yourname",
    },
    {
        blurb: "Support lokal, e-wallet friendly",
        kind: "link",
        name: "Trakteer",
        // PLACEHOLDER: swap with your real Trakteer page
        url: "https://trakteer.id/yourname",
    },
    {
        address: "bc1qyqg8yz8jansp7kt2t8r8h6gwyah8m3swmffs3w",
        blurb: "The original. On-chain, no middlemen",
        glyph: "₿",
        kind: "address",
        name: "Bitcoin",
        symbol: "BTC",
    },
    {
        address: "0xEe2CfF2fD2EF405348cdA75B48CE9090634e8A0F",
        blurb: "Funds my gas bill, among other things",
        glyph: "Ξ",
        kind: "address",
        name: "Ethereum",
        symbol: "ETH",
    },
    {
        address: "59pg2v1jbtxY1JhGobp2z9Tizf8KNmc2czkcqWSXEykC",
        blurb: "Fast, cheap, and it lands directly",
        glyph: "◎",
        kind: "address",
        name: "Solana",
        symbol: "SOL",
    },
];

export const DONATE_PAGE = {
    backLabel: "cd ~/",
    headline: "~/donate",
    tagline: "If my code made your day easier, a coffee funds the next one.",
};
