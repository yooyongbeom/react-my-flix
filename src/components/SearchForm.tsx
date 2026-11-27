import { useActionState, useRef } from "react";
import { SearchInput } from "./SearchInput";

type SearchState = { error: string | null; keyword: string };

export const SearchForm = ({
  onSearch,
}: {
  onSearch: (keyword: string) => void;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [state, formAction] = useActionState(
    async (_prev: SearchState, formData: FormData): Promise<SearchState> => {
      const keyword = String(formData.get("keyword") ?? "").trim();
      if (keyword.length < 2) {
        return { error: "두 글자 이상 입력하세요.", keyword };
      }
      onSearch(keyword);
      return { error: null, keyword };
    },

    { error: null, keyword: "" }
  );

  return (
    <form action={formAction} className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        aria-label="검색창으로 이동"
      >
        🔍
      </button>
      <SearchInput
        ref={inputRef}
        name="keyword"
        placeholder="제목 검색"
        defaultValue={state.keyword}
      />
      {state.error && (
        <p className="absolute top-full right-0 mt-1 text-xs text-brand">
          {state.error}
        </p>
      )}
    </form>
  );
};
