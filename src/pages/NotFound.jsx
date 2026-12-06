import Button from "../components/Button";

export default function NotFound({ go }) {
  return (
    <section className="grid min-h-[65vh] place-items-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="font-display text-8xl italic leading-none text-[#8f2447] md:text-9xl">404</p>
        <h1 data-hero className="mt-6 font-script text-4xl md:text-6xl">This page wandered off</h1>
        <p data-hero className="mx-auto mt-4 max-w-md text-stone-600">
          We can’t find the page you’re looking for. Let’s get you back to something delicious.
        </p>
        <div data-hero className="mt-8">
          <Button onClick={() => go("/")} className="bg-[#1f4438] text-white">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
