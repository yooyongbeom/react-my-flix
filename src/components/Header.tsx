import { cn } from "../lib/cn";
import { ProfileAvatar } from "./ProfileAvatar";
import { SearchForm } from "./SearchForm";
import { Link, NavLink, useNavigate } from "react-router";

const menus = [
  { label: "홈", to: "/" },
  { label: "내가 찜한 컨텐츠", to: "/my-list" },
];

export const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-8 bg-linear-to-b from-black/80 to-transparent px-6 md:px-12">
      <Link to="/" className="font-display text-3xl tracking-wide text-brand">
        MY-FLIX
      </Link>
      <nav>
        <ul className="flex gap-5 text-sm">
          {menus.map((m) => (
            <li key={m.to}>
              <NavLink
                to={m.to}
                end
                className={({ isActive }) =>
                  cn(
                    "text-white/70 transition hover:text-white",
                    isActive && "font-bold text-white"
                  )
                }
              >
                {m.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <SearchForm
          onSearch={(keyword) =>
            navigate(`/search?keyword=${encodeURIComponent(keyword)}`)
          }
        />
        <ProfileAvatar />
      </div>
    </header>
  );
};
