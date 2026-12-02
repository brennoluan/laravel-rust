import { Form, Link } from '@inertiajs/react';

export default function Register() {
    return (
        <main className="min-h-screen bg-[#f4f1ea] px-5 py-10 text-[#171717]">
            <div className="mx-auto max-w-md">
                <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#5c5c57]">
                    <span aria-hidden>←</span> Voltar
                </Link>

                <section className="rounded-3xl border border-black/8 bg-white p-7 shadow-[0_20px_60px_rgba(40,35,25,0.08)] sm:p-9">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b34e35]">Comece agora</p>
                    <h1 className="text-3xl font-semibold tracking-tight">Criar sua conta</h1>

                    <Form action="/register" method="post" className="mt-8 space-y-5">
                        {({ errors, processing }) => (
                            <>
                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold">Nome</span>
                                    <input
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        className="w-full rounded-xl border border-black/15 bg-[#fbfaf7] px-4 py-3 outline-none transition focus:border-[#b34e35] focus:ring-4 focus:ring-[#b34e35]/10"
                                    />
                                    {errors.name && (
                                        <span className="mt-2 block text-sm text-red-700">{errors.name}</span>
                                    )}
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold">E-mail</span>
                                    <input
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-black/15 bg-[#fbfaf7] px-4 py-3 outline-none transition focus:border-[#b34e35] focus:ring-4 focus:ring-[#b34e35]/10"
                                    />
                                    {errors.email && (
                                        <span className="mt-2 block text-sm text-red-700">{errors.email}</span>
                                    )}
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold">Senha</span>
                                    <input
                                        name="password"
                                        type="password"
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-black/15 bg-[#fbfaf7] px-4 py-3 outline-none transition focus:border-[#b34e35] focus:ring-4 focus:ring-[#b34e35]/10"
                                    />
                                    {errors.password && (
                                        <span className="mt-2 block text-sm text-red-700">{errors.password}</span>
                                    )}
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold">Confirmar senha</span>
                                    <input
                                        name="password_confirmation"
                                        type="password"
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-black/15 bg-[#fbfaf7] px-4 py-3 outline-none transition focus:border-[#b34e35] focus:ring-4 focus:ring-[#b34e35]/10"
                                    />
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-xl bg-[#171717] px-4 py-3 font-semibold text-white transition hover:bg-[#b34e35] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Criando conta...' : 'Criar conta'}
                                </button>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-center text-sm text-[#5c5c57]">
                        Já tem conta?{' '}
                        <Link href="/login" className="font-bold text-[#171717] underline underline-offset-4">
                            Entrar
                        </Link>
                    </p>
                </section>
            </div>
        </main>
    );
}
