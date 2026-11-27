import { use } from "react";
import { ProfileContext } from "../contexts/ProfileContext";
import { cn } from "../lib/cn";

export const ProfileAvatar = () => {
  const profile = use(ProfileContext);

  return (
    <div
      className={cn(
        "grid size-8 place-items-center rounded text-sm font-bold",
        profile.color
      )}
      title={profile.name}
    >
      {profile.name[0]}
    </div>
  );
};
