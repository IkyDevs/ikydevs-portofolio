import type { Metadata } from "next";
import Image from "next/image";
import { seviro } from "@/lib/content";
import desk from "@/public/image/seviro-desktop.png";
import phone from "@/public/image/seviro-hp.png";

export const metadata: Metadata = {
  title: "Seviro",
  description: "Seviro, aplikasi kasir, stok per outlet, pembelian, dan rekap kas buatan Ahmad Rofiki.",
};

export default function Seviro() {
  return (
    <main id="main" tabIndex={-1} className="case">
      <h1>Seviro</h1>
      <p className="lead">{seviro.tagline}</p>
      <p className="actions"><a className="btn dark" href={seviro.url} target="_blank" rel="noreferrer">Buka seviro.my.id</a></p>
      <figure className="shot">
        <Image src={desk} alt="Halaman depan Seviro di layar komputer" priority sizes="(max-width: 1200px) 92vw, 1100px" />
      </figure>
      <div className="case-body">
        <figure className="phone">
          <Image src={phone} alt="Halaman depan Seviro di layar HP" sizes="300px" />
        </figure>
        <div>
          <h2>Masalah yang diselesaikan</h2>
          <p>Catatan toko sering disalin dari buku ke buku. Seviro mengumpulkan penjualan, stok, pembelian, dan kas dalam satu akun.</p>
          <dl>
            {seviro.features.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </div>
      </div>
      <p><a className="link" href="/#kontak">Hubungi pengembang</a></p>
    </main>
  );
}
