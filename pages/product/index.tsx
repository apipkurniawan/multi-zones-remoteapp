import Link from "next/link";
import Head from "next/head";
import { bankProducts } from "@/lib/products";

export default function ProductPage() {
  return (
    <>
      <Head>
        <title>Produk Bank | Remote App</title>
        <meta
          name="description"
          content="Daftar produk bank untuk kebutuhan bisnis dan pengajuan digital."
        />
      </Head>

      <main className="min-h-screen bg-[#f6f8fb] text-[#102033]">
        <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-10 sm:px-8 lg:py-14">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f6feb]">
                Remote Banking Product
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
                Pilih produk bank yang sesuai dengan kebutuhan bisnis.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#56657a]">
                Klik salah satu produk untuk membaca ringkasan business news,
                lalu lanjutkan ke form pengajuan bila produk cocok.
              </p>
            </div>

            <div className="rounded-lg border border-[#d9e2ef] bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-[#64748b]">
                Alur pengajuan
              </p>
              <div className="mt-4 grid gap-3 text-sm text-[#334155]">
                <span className="rounded-md bg-[#eef5ff] px-4 py-3">
                  1. Pilih produk
                </span>
                <span className="rounded-md bg-[#eef5ff] px-4 py-3">
                  2. Baca business news dan CTA
                </span>
                <span className="rounded-md bg-[#eef5ff] px-4 py-3">
                  3. Isi form pengajuan
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {bankProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/business-news/${product.slug}`}
                className="group rounded-lg border border-[#d9e2ef] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#1f6feb] hover:shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#e8f1ff] px-3 py-1 text-xs font-semibold text-[#1f6feb]">
                    {product.category}
                  </span>
                  <span className="text-sm font-semibold text-[#64748b]">
                    {product.tenor}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-[#102033]">
                  {product.name}
                </h2>
                <p className="mt-3 leading-7 text-[#56657a]">
                  {product.summary}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md bg-[#f8fafc] p-4">
                    <p className="text-xs font-semibold uppercase text-[#64748b]">
                      Plafon
                    </p>
                    <p className="mt-1 font-bold">{product.limit}</p>
                  </div>
                  <div className="rounded-md bg-[#f8fafc] p-4">
                    <p className="text-xs font-semibold uppercase text-[#64748b]">
                      Rate
                    </p>
                    <p className="mt-1 font-bold">{product.rate}</p>
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center text-sm font-bold text-[#1f6feb]">
                  Lihat business news
                  <span className="ml-2 transition group-hover:translate-x-1">
                    -&gt;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
