export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="lost">
      <h1>Halaman tidak ditemukan.</h1>
      <p className="lead">Alamat yang Anda buka tidak tersedia.</p>
      <p className="actions"><a className="btn" href="/">Kembali ke beranda</a></p>
    </main>
  );
}
