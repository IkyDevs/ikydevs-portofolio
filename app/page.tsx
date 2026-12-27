import Image from "next/image";
import Rack from "@/components/Rack";
import { contact, seviro, site } from "@/lib/content";
import photo from "@/public/image/ikydevs.png";
import shot from "@/public/image/seviro-desktop.png";

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="bento">
      <section id="tentang" className="tile hello">
        <h1>Halo, saya Iky.</h1>
        <p className="lead">Ahmad Rofiki, developer asal Indonesia. Saya membangun aplikasi web, dengan latar belakang servis HP dan pekerjaan lapangan.</p>
      </section>

      <figure className="tile me">
        <Image src={photo} alt="Ahmad Rofiki duduk di meja konter dengan laptop" priority sizes="(max-width: 860px) 100vw, 40vw" />
      </figure>

      <section id="project" className="tile project">
        <div>
          <h2>Seviro</h2>
          <p>{seviro.tagline} Saya yang membangunnya.</p>
          <p className="actions">
            <a className="btn" href="/seviro">Lihat detail</a>
            <a className="link" href={seviro.url} target="_blank" rel="noreferrer">seviro.my.id</a>
          </p>
        </div>
        <a className="shot" href="/seviro" aria-label="Lihat project Seviro">
          <Image src={shot} alt="Halaman depan Seviro" sizes="(max-width: 860px) 90vw, 55vw" />
        </a>
      </section>

      <section id="pengalaman" className="tile work">
        <h2>Pengalaman</h2>
        <Rack />
      </section>

      <section id="kontak" className="tile contact">
        <h2>Mari terhubung.</h2>
        <p><a className="mail" href={contact}>{site.email ?? "Hubungi via Instagram"}</a></p>
        <p className="actions">
          <a className="link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link" href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </p>
      </section>
    </main>
  );
}
