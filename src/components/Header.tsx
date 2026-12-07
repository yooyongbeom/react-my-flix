import { Link, useNavigate } from "@tanstack/react-router";
import { ProfileAvatar } from "./ProfileAvatar";
import { SearchForm } from "./SearchForm";
import { useFavorites } from "../store/favorites";
import { useAuth } from "../store/auth";
import { logout } from "../lib/auth";
import { motion, useScroll, useTransform } from "motion/react";

const menus = [
  { label: "홈", to: "/" },
  { label: "내가 찜한 컨텐츠", to: "/my-list" },
];

export const Header = () => {
  const navigate = useNavigate();
  const count = useFavorites((s) => s.movies.length);
  const user = useAuth((s) => s.user);

  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(20,20,20,0)", "rgba(20,20,20,1)"],
  );

  return (
    <motion.header
      style={{ backgroundColor }}
      className="fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-8 bg-linear-to-b from-black/80 to-transparent px-6 md:px-12"
    >
      <Link to="/" className="font-display text-3xl tracking-wide text-brand">
        MY-FLIX
      </Link>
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
                {m.to === "/my-list" && count > 0 && (
                  <span className="ml-1 rounded bg-brand px-1.5 text-xs text-white">
                    {count}
                  </span>
                )}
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
        {user ? (
          <>
            <ProfileAvatar />
            <button
              onClick={() => logout()}
              className="text-sm text-white/70 hover:text-white"
            >
              로그아웃
            </button>
          </>
        ) : (
          <Link
            to="/login"
            search={{ redirect: "/" }}
            className="rounded bg-brand px-3 py-1 text-sm font-bold"
          >
            로그인
          </Link>
        )}
      </div>
    </motion.header>
  );
};
