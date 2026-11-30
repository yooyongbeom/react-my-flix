import { Link, useNavigate } from "@tanstack/react-router";
import { ProfileAvatar } from "./ProfileAvatar";
import { SearchForm } from "./SearchForm";

const menus = [
  { label: "홈", to: "/" },
  { label: "내가 찜한 컨텐츠", to: "/my-list" },
];

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-8 bg-linear-to-b from-black/80 to-transparent px-6 md:px-12">
      <a href="/" className="font-display text-3xl tracking-wide text-brand">
        MY-FLIX
      </a>
      <nav>
        <ul className="flex gap-5 text-sm">
          {menus.map((m) => (
            <li key={m.to}>
              <Link
                to={m.to}
                activeOptions={{ exact: true }}
                className="transition hover:text-white"
                activeProps={{ className: "font-bold text-white" }}
                inactiveProps={{ className: "text-white/70" }}
              >
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <SearchForm
          onSearch={(keyword) =>
            navigate({ to: "/search", search: { keyword } })
          }
        />
        <ProfileAvatar />
      </div>
    </header>
  );
};
