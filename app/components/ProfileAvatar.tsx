"use client";

import { useState } from "react";

interface ProfileAvatarProps {
  avatarUrl?: string | null;
  initials: string;
  avatarColor: string; // Tailwind bg class(es), e.g. "bg-gradient-to-br from-purple-400 to-purple-600"
  className?: string;  // size + shape, e.g. "w-14 h-14 rounded-2xl shrink-0"
  textClassName?: string;
}

export default function ProfileAvatar({
  avatarUrl,
  initials,
  avatarColor,
  className = "w-10 h-10 rounded-xl shrink-0",
  textClassName = "text-sm font-bold",
}: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = !!avatarUrl && !imgError;

  return (
    <div
      className={`${className} ${avatarColor} flex items-center justify-center text-white font-bold overflow-hidden`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={initials}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className={textClassName}>{initials}</span>
      )}
    </div>
  );
}
