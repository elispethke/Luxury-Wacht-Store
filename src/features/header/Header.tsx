import { useEffect, useState } from 'react';

const NAV = [
    { label: 'Collections', href: '#colecoes' },
    { label: 'Craftsmanship', href: '#manufatura' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Boutique', href: '#boutique' },
];

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleScrollToSchedule = () => {
        document.getElementById('schedule')?.scrollIntoView({
            behavior: 'smooth',
        });
    };

    return (
        <header
            className={`
                fixed inset-x-0 top-0 z-50
                transition-all duration-500 ease-in-out
                ${scrolled
                    ? 'border-b border-gold/10 bg-obsidian/95 backdrop-blur-[14px]'
                    : 'border-b border-transparent bg-transparent'
                }
            `}
        >
            <div className="mx-auto max-w-[1280px] px-[44px]">
                <div className="flex h-20 items-center">

                    {/* Logo */}
                    <a
                        href="#"
                        className="leading-none no-underline"
                    >
                        <div
                            className="
                                font-serif
                                text-[20px]
                                font-light
                                tracking-luxury2
                                text-gold-light
                            "
                        >
                            AUTUMN
                        </div>

                        <div
                            className="
                                mt-[3px]
                                font-sans
                                text-[8px]
                                uppercase
                                tracking-luxury3
                                text-gold-muted
                            "
                        >
                            Maison Horlogère
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="ml-auto mr-10 hidden items-center gap-[40px] lg:flex">
                        {NAV.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="
                                    font-sans
                                    text-[10px]
                                    uppercase
                                    tracking-luxury
                                    text-ivory-muted/65
                                    no-underline
                                    transition-colors
                                    duration-300
                                    hover:text-gold
                                "
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-5">

                        {/* Search */}
                        <button
                            aria-label="Search"
                            className="
                                flex items-center
                                p-0
                                text-ivory-muted/55
                                transition-colors
                                duration-300
                                hover:text-ivory
                            "
                        >
                            <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                            >
                                <circle
                                    cx="11"
                                    cy="11"
                                    r="8"
                                />

                                <path d="m21 21-4.35-4.35" />
                            </svg>
                        </button>

                        {/* CTA */}
                        <button
                            onClick={handleScrollToSchedule}
                            className="
                                hidden
                                border border-gold/40
                                bg-transparent
                                px-[20px]
                                py-[9px]
                                font-sans
                                text-[9px]
                                uppercase
                                tracking-luxury5
                                text-gold
                                transition-all
                                duration-300
                                hover:border-gold
                                hover:bg-gold/10
                                lg:block
                            "
                        >
                            Book Appointment
                        </button>

                        {/* Burger */}
                        <button
                            aria-label="Menu"
                            onClick={() => setOpen((prev) => !prev)}
                            className="
                                flex
                                p-0
                                text-ivory-muted/70
                                lg:hidden
                            "
                        >
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                            >
                                {open ? (
                                    <>
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </>
                                ) : (
                                    <>
                                        <path d="M4 6h16" />
                                        <path d="M4 12h16" />
                                        <path d="M4 18h16" />
                                    </>
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`
                    overflow-hidden
                    bg-obsidian/95
                    backdrop-blur-[14px]
                    transition-all duration-300 ease-in-out
                    ${open
                        ? 'max-h-[320px] border-t border-gold/10 opacity-100'
                        : 'max-h-0 border-t border-transparent opacity-0'
                    }
                `}
            >
                <nav className="flex flex-col gap-[18px] px-[44px] py-6">
                    {NAV.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="
                                font-sans
                                text-[10px]
                                uppercase
                                tracking-luxury
                                text-ivory-muted/65
                                no-underline
                            "
                        >
                            {item.label}
                        </a>
                    ))}

                    <button
                        onClick={() => {
                            setOpen(false);
                            handleScrollToSchedule();
                        }}
                        className="
                            mt-[6px]
                            self-start
                            border border-gold/40
                            bg-transparent
                            px-[20px]
                            py-[9px]
                            font-sans
                            text-[9px]
                            uppercase
                            tracking-luxury5
                            text-gold
                        "
                    >
                        Book Appointment
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;