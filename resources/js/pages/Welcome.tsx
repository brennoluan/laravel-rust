import { Link, usePage } from '@inertiajs/react';

interface Props {
    laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
    const { auth } = usePage<{ auth: { name: string } | null }>().props;

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#171717] text-white">
            <div className="absolute -left-32 top-20 size-96 rounded-full bg-[#b34e35]/25 blur-[100px]" />
            <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-[#d7aa65]/15 blur-[90px]" />

            <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-7">
                <span className="text-lg font-bold tracking-tight">Laravel Rust</span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                    v{laravelVersion}
                </span>
            </nav>

            <section className="relative z-10 mx-auto grid min-h-[calc(100vh-98px)] max-w-6xl items-center px-5 pb-16">
                <div className="max-w-3xl">
                    <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[#d7aa65]">
                        Conta pessoal
                    </p>
                    <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
                        Entre, organize e avance.
                    </h1>
                    <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
                        Crie sua conta em segundos e acesse um painel simples, seguro e pronto para crescer.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        {auth ? (
                            <Link
                                href="/dashboard"
                                className="rounded-full bg-[#d7aa65] px-6 py-3.5 font-semibold text-[#171717] transition hover:bg-white"
                            >
                                Abrir painel
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/register"
                                    className="rounded-full bg-[#d7aa65] px-6 py-3.5 font-semibold text-[#171717] transition hover:bg-white"
                                >
                                    Criar conta
                                </Link>
                                <Link
                                    href="/login"
                                    className="rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:border-white/60"
                                >
                                    Entrar
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
}
