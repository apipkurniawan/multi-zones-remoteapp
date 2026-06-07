import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import { bankProducts, findProduct, type BankProduct } from "@/lib/products";

type BusinessNewsPageProps = {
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

export const getStaticProps: GetStaticProps<BusinessNewsPageProps> = ({
  params,
}) => {
  const product = findProduct(params?.slug);

  return {
    props: {
      product: product ?? null,
    },
  };
};

export default function BusinessNewsPage({
  product,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8fb] px-5 text-[#102033]">
        <div className="max-w-md rounded-lg border border-[#d9e2ef] bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Produk tidak ditemukan</h1>
          <p className="mt-3 text-[#56657a]">
            Produk yang dipilih belum tersedia di katalog remote app.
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
        <title>{product.name} Business News | Remote App</title>
      </Head>

      <main className="min-h-screen bg-[#f6f8fb] text-[#102033]">
        <article className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_360px] lg:py-14">
          <section className="rounded-lg border border-[#d9e2ef] bg-white p-6 shadow-sm sm:p-8">
            <Link
              href="/product"
              className="text-sm font-bold text-[#1f6feb] hover:text-[#185abc]"
            >
              &lt;- Kembali ke produk
            </Link>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1f6feb]">
                Business News
              </p>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                {product.name} membantu bisnis menjaga momentum pertumbuhan.
              </h1>
              <p className="mt-5 text-lg leading-8 text-[#56657a]">
                {product.highlight} Produk ini dirancang agar pemilik usaha
                dapat membuat keputusan pendanaan dan transaksi dengan lebih
                cepat, terukur, dan transparan.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-md bg-[#f8fafc] p-4">
                <p className="text-xs font-semibold uppercase text-[#64748b]">
                  Kategori
                </p>
                <p className="mt-2 font-bold">{product.category}</p>
              </div>
              <div className="rounded-md bg-[#f8fafc] p-4">
                <p className="text-xs font-semibold uppercase text-[#64748b]">
                  Nilai Produk
                </p>
                <p className="mt-2 font-bold">{product.limit}</p>
              </div>
              <div className="rounded-md bg-[#f8fafc] p-4">
                <p className="text-xs font-semibold uppercase text-[#64748b]">
                  Tenor
                </p>
                <p className="mt-2 font-bold">{product.tenor}</p>
              </div>
            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-[#475569]">
              <p>
                Banyak bisnis sedang menyeimbangkan kebutuhan ekspansi dengan
                disiplin arus kas. Karena itu, produk perbankan digital yang
                jelas dari sisi biaya, limit, dan proses pengajuan menjadi
                penting untuk menjaga operasional tetap bergerak.
              </p>
              <p>
                Dengan {product.name}, nasabah dapat memulai pengajuan dari
                kanal digital remote app, menyiapkan dokumen utama, lalu
                menunggu proses verifikasi lanjutan dari tim bank.
              </p>
            </div>
          </section>

          <aside className="h-fit rounded-lg border border-[#cfe0f7] bg-[#0f2e58] p-6 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9cc7ff]">
              CTA Pengajuan
            </p>
            <h2 className="mt-4 text-2xl font-bold">
              Tertarik dengan {product.name}?
            </h2>
            <p className="mt-3 leading-7 text-[#dbeafe]">
              Lanjutkan ke form pengajuan singkat. Setelah submit, nasabah
              akan diarahkan kembali ke halaman produk.
            </p>
            <Link
              href={`/product/apply/${product.slug}`}
              className="mt-6 flex w-full items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-bold text-[#0f2e58] transition hover:bg-[#dbeafe]"
            >
              Ajukan Sekarang
            </Link>
          </aside>
        </article>
      </main>
    </>
  );
}
