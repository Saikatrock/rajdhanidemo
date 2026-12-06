import { SHOP } from "../data";
import { waLink } from "../utils";
import { field } from "../styles";
import Button from "../components/Button";
import PageBanner from "../components/pagebannergal";

export default function Contact() {
  const send = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.open(waLink(`Hi ${SHOP.name}, I am ${data.get("name")} (${data.get("phone")}).\n${data.get("message")}`), "_blank", "noopener");
  };

  return (
    <>
      <PageBanner title="Contact us" sub="Get in touch for table bookings and restaurant enquiries." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2">
        <div data-reveal className="space-y-5">
          {[["Address", SHOP.address], ["Phone", SHOP.phone], ["Email", SHOP.email], ["Hours", SHOP.hours]].map(([k, v]) => (
            <div key={k}>
              <h2 className="font-display text-xl">{k}</h2>
              <p className="text-stone-600">{v}</p>
            </div>
          ))}
          {SHOP.mapEmbed && <iframe title="Map" src={SHOP.mapEmbed} loading="lazy" className="h-64 w-full rounded-2xl border-0" />}
        </div>
        <form data-reveal onSubmit={send} className="space-y-4">
          <input required name="name" aria-label="Your name" placeholder="Your name" className={field} />
          <input required name="phone" type="tel" aria-label="Phone number" placeholder="Phone number" className={field} />
          <textarea required name="message" rows="5" aria-label="Message" placeholder="How can we help?" className={field} />
          <Button type="submit" className="bg-[#1f4438] text-white">Send on WhatsApp</Button>
        </form>
      </section>
    </>
  );
}
