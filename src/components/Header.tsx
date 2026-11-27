import { cn } from "../lib/cn";
import { ProfileAvatar } from "./ProfileAvatar";
import { SearchForm } from "./SearchForm";

const menus = [
  { label: "홈", href: "/" },
  { label: "내가 찜한 컨텐츠", href: "/my-list" },
];
export const Header = ({ current = "/" }: { current?: string }) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-8 bg-linear-to-b from-black/80 to-transparent px-6 md:px-12">
      <a href="/" className="font-display text-3xl tracking-wide text-brand">
        MYFLIX
      </a>
      <nav>
        <ul className="flex gap-5 text-sm">
          {menus.map((m) => (
            <li key={m.href}>
              <a
                href={m.href}
                className={cn(
                  "text-white/70 transition hover:text-white",
                  current === m.href && "font-bold text-white"
                )}
              >
                {m.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <SearchForm onSearch={(keyword) => console.log("검색 : ", keyword)} />
        <ProfileAvatar />
      </div>
    </header>
  );
};
