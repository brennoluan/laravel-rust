import { Form, Link } from '@inertiajs/react';

interface Props {
    name: string;
    email: string;
}

export default function Dashboard({ name, email }: Props) {
    const firstName = name.split(' ')[0];

    return (
        <main className="min-h-screen bg-[#f4f1ea] text-[#171717]">
            <nav className="border-b border-black/8 bg-white/80">
                <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
                    <Link href="/dashboard" className="text-lg font-bold tracking-tight">
                        Painel
                    </Link>
                    <Form action="/logout" method="post">
                        <button
                            type="submit"
                            className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold transition hover:border-[#b34e35] hover:text-[#b34e35]"
                        >
                            Sair
                        </button>
                    </Form>
                </div>
            </nav>

            <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
                <header className="mb-10">
                    <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#b34e35]">Seu espaço</p>
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Olá, {firstName}</h1>
                    <p className="mt-3 text-[#686862]">Você entrou com sucesso na sua conta.</p>
                </header>

                <section className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-3xl bg-[#171717] p-7 text-white sm:p-9">
                        <p className="text-sm text-white/60">Resumo da conta</p>
                        <h2 className="mt-3 text-2xl font-semibold">Tudo pronto</h2>
                        <p className="mt-3 max-w-md leading-7 text-white/65">
                            Sua sessão está ativa e seus dados estão protegidos. Use esta área como ponto de partida para
                            construir os próximos recursos.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-black/8 bg-white p-7 sm:p-9">
                        <p className="text-sm font-semibold text-[#686862]">Conta</p>
                        <dl className="mt-5 space-y-5">
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-[#99978f]">Nome</dt>
                                <dd className="mt-1 font-semibold">{name}</dd>
                            </div>
                            <div>
                                <dt className="text-xs uppercase tracking-wider text-[#99978f]">E-mail</dt>
                                <dd className="mt-1 font-semibold break-all">{email}</dd>
                            </div>
                        </dl>
                    </div>
                </section>
            </div>
        </main>
    );
}
