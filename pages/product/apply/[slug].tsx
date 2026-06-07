import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { FormEvent } from "react";
import { bankProducts, findProduct, type BankProduct } from "@/lib/products";

type ProductApplicationPageProps = {
  product: BankProduct | null;
};

export const getStaticPaths: GetStaticPaths = () => {
  return {
    paths: bankProducts.map((product) => ({
      params: { slug: product.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<ProductApplicationPageProps> = ({
  params,
}) => {
  const product = findProduct(params?.slug);

  return {
    props: {
      product: product ?? null,
    },
  };
};

export default function ProductApplicationPage({
  product,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/product");
  }

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5 text-[#102033]">
        <div className="max-w-md rounded-lg border border-[#d9e2ef] bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Form tidak tersedia</h1>
          <p className="mt-3 text-[#56657a]">
            Produk pengajuan tidak ditemukan. Pilih produk dari katalog.
          </p>
          <Link
            href="/product"
            className="mt-6 inline-flex rounded-md bg-[#1f6feb] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#185abc]"
          >
            Kembali ke Produk
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>Ajukan {product.name} | Remote App</title>
      </Head>

      <main className="min-h-screen bg-[#f6f8fb] px-5 py-10 text-[#102033] sm:px-8 lg:py-14">
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-lg border border-[#d9e2ef] bg-white p-6 shadow-sm">
            <Link
              href={`/business-news/${product.slug}`}
              className="text-sm font-bold text-[#1f6feb] hover:text-[#185abc]"
            >
              &lt;- Kembali ke business news
            </Link>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#1f6feb]">
              Form Pengajuan
            </p>
            <h1 className="mt-4 text-3xl font-bold">{product.name}</h1>
            <p className="mt-4 leading-7 text-[#56657a]">{product.summary}</p>

            <div className="mt-6 space-y-3 rounded-md bg-[#f8fafc] p-4">
              <p className="text-sm font-bold">Dokumen awal</p>
              {product.requirements.map((requirement) => (
                <div
                  key={requirement}
                  className="flex gap-3 text-sm text-[#475569]"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#1f6feb]" />
                  <span>{requirement}</span>
                </div>
              ))}
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-[#d9e2ef] bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[#334155]">
                Nama Pemohon
                <input
                  required
                  name="name"
                  placeholder="Contoh: Budi Santoso"
                  className="rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#334155]">
                Nomor Telepon
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  className="rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#334155] sm:col-span-2">
                Email Bisnis
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="nama@perusahaan.com"
                  className="rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#334155]">
                Nama Usaha
                <input
                  required
                  name="businessName"
                  placeholder="Contoh: CV Maju Bersama"
                  className="rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#334155]">
                Kebutuhan Dana
                <select
                  required
                  name="fundingNeed"
                  className="rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pilih kebutuhan
                  </option>
                  <option value="operasional">Operasional usaha</option>
                  <option value="ekspansi">Ekspansi bisnis</option>
                  <option value="transaksi">Transaksi harian</option>
                  <option value="investasi">Investasi kas</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#334155] sm:col-span-2">
                Catatan Pengajuan
                <textarea
                  name="notes"
                  rows={5}
                  placeholder="Tuliskan ringkasan kebutuhan bisnis Anda"
                  className="resize-none rounded-md border border-[#cbd5e1] px-4 py-3 font-normal outline-none transition focus:border-[#1f6feb] focus:ring-2 focus:ring-[#bfdbfe]"
                />
              </label>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#64748b]">
                Submit akan mengarahkan kembali ke halaman produk.
              </p>
              <button
                type="submit"
                className="rounded-md bg-[#1f6feb] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#185abc]"
              >
                Submit Pengajuan
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
