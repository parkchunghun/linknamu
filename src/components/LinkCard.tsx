"use client";

import type { LinkItem } from "@/data/site";

export default function LinkCard({ id, title, description, url }: LinkItem) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 늦추지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${id}`);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="block rounded-xl border border-stone-200 bg-white px-5 py-4 text-center transition-colors hover:border-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-stone-700 dark:bg-stone-800 dark:hover:border-green-500 dark:focus-visible:outline-green-500"
    >
      <span className="block font-semibold">{title}</span>
      {description && (
        <span className="mt-1 block text-sm text-stone-600 dark:text-stone-400">
          {description}
        </span>
      )}
    </a>
  );
}
