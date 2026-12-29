import { FaInstagram, FaSoundcloud, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";

const social = [
  { name: "Instagram", href: "https://instagram.com/badbeat", Icon: FaInstagram },
  { name: "SoundCloud", href: "https://soundcloud.com/badbeat", Icon: FaSoundcloud },
  { name: "YouTube", href: "https://youtube.com/@djtinog", Icon: FaYoutube },
  { name: "TikTok", href: "https://tiktok.com/@badbeat.official", Icon: FaTiktok },
  { name: "Facebook", href: "https://facebook.com/badbeat", Icon: FaFacebookF },
];

export default function Footer() {
  return (
    <footer className="bg-red text-black">
      <div className="wrap py-16 md:py-24">
        <h2 className="title">Book BADBEAT</h2>
        <a
          href="mailto:bookings@mntra.vegas"
          className="mt-6 inline-block text-2xl font-bold underline decoration-2 underline-offset-8 hover:text-white md:text-4xl"
        >
          bookings@mntra.vegas
        </a>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <div className="-ml-3 flex">
            {social.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener" aria-label={name} className="p-3 text-2xl hover:text-white">
                <Icon />
              </a>
            ))}
          </div>
          <p className="font-medium">© {new Date().getFullYear()} BADBEAT, Las Vegas</p>
        </div>
      </div>
    </footer>
  );
}
