import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/site";

export default function Home() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-md px-8 pb-12 pt-16">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <Profile {...profile} />

      <ul className="mt-12 space-y-7">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
