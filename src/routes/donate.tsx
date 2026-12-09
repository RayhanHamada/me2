import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, ExternalLink, Heart } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import type {
    AddressChannel,
    DonationChannel,
    LinkChannel,
} from "@/lib/constants";
import { DONATE_PAGE, DONATION_CHANNELS } from "@/lib/constants";
import { pageHead, SITE_NAME } from "@/lib/seo";

type Fire = (x: number, y: number) => void;

const CONFETTI_COLORS = [
    "#f5c518",
    "#a78bfa",
    "#22d3ee",
    "#f472b6",
    "#4ade80",
] as const;

const CONFETTI_PARTICLES_PER_BURST = 32;
const CONFETTI_LIFETIME_MS = 1400;
const CLIPBOARD_RESET_MS = 2000;

const usePrefersReducedMotion = () => {
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => {
            setReduced(query.matches);
        };
        update();
        query.addEventListener("change", update);
        return () => {
            query.removeEventListener("change", update);
        };
    }, []);

    return reduced;
};

interface Particle {
    id: number;
    x: number;
    y: number;
    angle: number;
    velocity: number;
    size: number;
    rotation: number;
    color: string;
}

const useConfetti = (reducedMotion: boolean) => {
    const [particles, setParticles] = useState<Particle[]>([]);
    const nextId = useRef(0);

    const fire = useCallback(
        (originX: number, originY: number) => {
            if (reducedMotion) {
                return;
            }
            const batch: Particle[] = Array.from(
                { length: CONFETTI_PARTICLES_PER_BURST },
                () => {
                    nextId.current += 1;
                    return {
                        angle: Math.random() * Math.PI * 2,
                        color: CONFETTI_COLORS[
                            Math.floor(Math.random() * CONFETTI_COLORS.length)
                        ],
                        id: nextId.current,
                        rotation: Math.random() * 360,
                        size: 4 + Math.random() * 5,
                        velocity: 80 + Math.random() * 140,
                        x: originX,
                        y: originY,
                    };
                }
            );
            setParticles((previous) => [...previous, ...batch]);
            window.setTimeout(() => {
                const batchIds = new Set(batch.map((particle) => particle.id));
                setParticles((previous) =>
                    previous.filter((particle) => !batchIds.has(particle.id))
                );
            }, CONFETTI_LIFETIME_MS);
        },
        [reducedMotion]
    );

    return { fire, particles };
};

interface LinkChannelCardProps {
    channel: LinkChannel;
    fire: Fire;
}

const LinkChannelCard = ({ channel, fire }: LinkChannelCardProps) => {
    const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        fire(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    return (
        <a
            className="donation-card"
            href={channel.url}
            onClick={handleClick}
            rel="noreferrer"
            target="_blank"
        >
            <span className="donation-card-icon" aria-hidden="true">
                <Heart className="size-5" />
            </span>
            <span className="donation-card-body">
                <span className="donation-card-name">{channel.name}</span>
                <span className="donation-card-blurb">{channel.blurb}</span>
            </span>
            <ExternalLink
                aria-hidden="true"
                className="donation-card-chevron size-4"
            />
        </a>
    );
};

interface AddressChannelCardProps {
    channel: AddressChannel;
    fire: Fire;
}

const AddressChannelCard = ({ channel, fire }: AddressChannelCardProps) => {
    const [copied, setCopied] = useState(false);
    const resetTimer = useRef<number | null>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(
        () => () => {
            if (resetTimer.current !== null) {
                window.clearTimeout(resetTimer.current);
            }
        },
        []
    );

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(channel.address);
        } catch {
            return;
        }
        setCopied(true);
        if (resetTimer.current !== null) {
            window.clearTimeout(resetTimer.current);
        }
        resetTimer.current = window.setTimeout(() => {
            setCopied(false);
        }, CLIPBOARD_RESET_MS);

        const rect = buttonRef.current?.getBoundingClientRect();
        if (rect) {
            fire(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
    };

    return (
        <button
            className="donation-card"
            onClick={() => {
                handleCopy().catch(() => null);
            }}
            ref={buttonRef}
            type="button"
        >
            <span className="donation-card-icon" aria-hidden="true">
                {channel.glyph}
            </span>
            <span className="donation-card-body">
                <span className="donation-card-name">
                    {channel.name}
                    <span className="donation-card-ticker">
                        {channel.symbol}
                    </span>
                </span>
                <span
                    className={
                        copied
                            ? "donation-card-blurb donation-blurb-copied"
                            : "donation-card-blurb donation-address-text"
                    }
                >
                    {copied ? "Copied to clipboard" : channel.address}
                </span>
            </span>
            <span className="donation-card-chevron" aria-hidden="true">
                {copied ? (
                    <Check className="size-4" />
                ) : (
                    <Copy className="size-4" />
                )}
            </span>
        </button>
    );
};

const renderChannel = (channel: DonationChannel, fire: Fire) => {
    switch (channel.kind) {
        case "link": {
            return (
                <LinkChannelCard
                    channel={channel}
                    fire={fire}
                    key={channel.name}
                />
            );
        }
        case "embed": {
            return (
                <iframe
                    className="w-full rounded-xl border-none bg-[#f9f9f9] p-1"
                    height="712"
                    key={channel.name}
                    sandbox="allow-scripts"
                    src={channel.src}
                    title={channel.name}
                />
            );
        }
        case "address": {
            return (
                <AddressChannelCard
                    channel={channel}
                    fire={fire}
                    key={channel.name}
                />
            );
        }
        default: {
            const exhaustive: never = channel;
            return exhaustive;
        }
    }
};

const DonatePage = () => {
    const reducedMotion = usePrefersReducedMotion();
    const { fire, particles } = useConfetti(reducedMotion);

    return (
        <div className="flex w-full flex-col items-center px-5 pt-12 pb-20 md:pt-20">
            {particles.map((particle) => (
                <span
                    aria-hidden="true"
                    className="donation-confetti"
                    key={particle.id}
                    style={
                        {
                            "--angle": `${particle.angle}rad`,
                            "--velocity": `${particle.velocity}px`,
                            backgroundColor: particle.color,
                            height: `${particle.size}px`,
                            left: `${particle.x}px`,
                            rotate: `${particle.rotation}deg`,
                            top: `${particle.y}px`,
                            width: `${particle.size}px`,
                        } as React.CSSProperties
                    }
                />
            ))}

            <p className="donation-prompt">
                <span className="donation-prompt-symbol">$</span>
                {DONATE_PAGE.headline}
                <span className="donation-prompt-cursor" aria-hidden="true" />
            </p>

            <h1 className="donation-headline">buy me a coffee?</h1>
            <p className="donation-tagline">{DONATE_PAGE.tagline}</p>

            <div className="donation-channel-grid">
                {DONATION_CHANNELS.map((channel) =>
                    renderChannel(channel, fire)
                )}
            </div>

            <p className="donation-footnote">
                Every channel above goes straight to me. Terima kasih!
            </p>

            <Link className="donation-back-link" to="/">
                {DONATE_PAGE.backLabel}
            </Link>
        </div>
    );
};

export const Route = createFileRoute("/donate")({
    component: DonatePage,
    head: () =>
        pageHead({
            description:
                "Support Rayhan Hamada — GitHub Sponsors, Ko-fi, Trakteer, BTC, ETH, SOL.",
            path: "/donate",
            title: `Donate · ${SITE_NAME}`,
        }),
});
