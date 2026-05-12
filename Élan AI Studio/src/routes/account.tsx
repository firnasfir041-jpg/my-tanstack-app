import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/account")({
  component: Account,
  head: () => ({ meta: [{ title: "Account — Veloura" }] }),
});

function Account() {
  return (
    <div className="mx-auto max-w-md px-6 py-24">
      <div className="text-center">
        <div className="eyebrow">Veloura Member</div>
        <h1 className="font-display text-4xl mt-4">Sign in</h1>
        <p className="mt-3 text-sm text-muted-foreground">Concierge, wishlist, and private previews — all in one place.</p>
      </div>
      <form className="mt-12 space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="eyebrow block mb-2">Email</label>
          <input type="email" className="w-full bg-transparent border-b border-foreground/30 py-2 outline-none focus:border-foreground" />
        </div>
        <div>
          <label className="eyebrow block mb-2">Password</label>
          <input type="password" className="w-full bg-transparent border-b border-foreground/30 py-2 outline-none focus:border-foreground" />
        </div>
        <button className="w-full bg-foreground text-background py-4 text-xs tracking-[0.3em] uppercase">Continue</button>
        <button type="button" className="w-full border border-foreground/30 py-4 text-xs tracking-[0.3em] uppercase hover:border-foreground">Continue with Apple</button>
      </form>
      <div className="mt-10 text-center text-xs text-muted-foreground">
        New to Veloura? <Link to="/account" className="underline underline-offset-4">Request an invitation</Link>
      </div>
    </div>
  );
}