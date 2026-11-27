import { cn } from "../lib/cn";

/* React.ComponentProps<'input'> 
 input이 받을 수 있는 모든 속성의 타입
*/
// = {
//   value?, defaultValue?, placeholder?, name?, type?, disabled?, required?,
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void,
//   onBlur?, onFocus?, onKeyDown?, className?, id?, style?,
//   aria-invalid?, aria-label?, ... ,
//   ref?: Ref<HTMLInputElement>
// }

export const SearchInput = ({
  ref,
  className,
  ...props
}: React.ComponentProps<"input">) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-40 rounded border border-white/40 bg-black/60 px-3 py-1 text-sm outline-none focus:border-white md:w-56",
        className
      )}
      {...props}
    />
  );
};
