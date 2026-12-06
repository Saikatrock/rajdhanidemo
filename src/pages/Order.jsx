import { SHOP } from "../data";
import { waLink } from "../utils";
import { field } from "../styles";
import Button from "../components/Button";
import PageBanner from "../components/PageBanner";

export default function Order({ cart, changeQty, go }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = cart.map((i) => `• ${i.name} x ${i.qty} = ₹${i.price * i.qty}`).join("\n");
    const msg = `New order for ${SHOP.name}\n\n${lines}\n\nTotal: ₹${total}\n\nName: ${d.get("name")}\nType: ${d.get("type")}\nDate & time: ${d.get("when")}\nNotes / address: ${d.get("notes") || "-"}`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <>
      <PageBanner title="Your order" sub="Review it, then send it to us on WhatsApp." />
      <section className="mx-auto max-w-3xl px-6 py-16">
        {cart.length === 0 ? (
          <div className="text-center">
            <p className="mb-6 text-stone-600">Your order is empty. Explore the restaurant menu to get started.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={() => go("/restaurant")} className="bg-[#1f4438] text-white">Restaurant menu</Button>
            </div>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-stone-200 rounded-2xl bg-white px-5">
              {cart.map((i) => (
                <li key={i.name} className="flex items-center justify-between gap-3 py-4">
                  <span className="flex-1">{i.name}</span>
                  <div className="flex items-center gap-3">
                    <button aria-label={`Remove one ${i.name}`} onClick={() => changeQty(i.name, -1)} className="h-8 w-8 rounded-full border">−</button>
                    <span>{i.qty}</span>
                    <button aria-label={`Add one ${i.name}`} onClick={() => changeQty(i.name, 1)} className="h-8 w-8 rounded-full border">+</button>
                  </div>
                  <span className="w-20 text-right font-semibold">₹{i.price * i.qty}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-right font-display text-2xl">Total ₹{total}</p>
            <form onSubmit={placeOrder} className="mt-8 space-y-4">
              <input required name="name" aria-label="Your name" placeholder="Your name" className={field} />
              <select name="type" aria-label="Order type" className={field}>
                <option>Pickup</option>
                <option>Delivery</option>
                <option>Dine in</option>
              </select>
              <input required name="when" type="datetime-local" aria-label="Date and time" className={field} />
              <textarea name="notes" rows="3" aria-label="Notes or address" placeholder="Address or other notes" className={field} />
              <Button type="submit" className="w-full bg-[#1f4438] text-white">Place order on WhatsApp</Button>
            </form>
          </>
        )}
      </section>
    </>
  );
}
