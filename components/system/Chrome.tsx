import { profile } from "@/lib/data";
export default function Chrome() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 font-mono text-xs md:px-10">
      <a href="#top" className="text-fg">ys // ai</a>
      {profile.openToWork && <span className="flex items-center gap-2 text-ok"><span className="h-2 w-2 rounded-full bg-ok" />open to work</span>}
    </header>
  );
}
