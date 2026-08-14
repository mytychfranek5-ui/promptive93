"use client";

import { useNavigate, useRouterState, type AnyRouter } from "@tanstack/react-router";
import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";

/**
 * Small compatibility layer so the app's components can keep using the
 * `next/link` + `next/navigation` API shape while running on TanStack Router.
 */

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  replace?: boolean;
  prefetch?: boolean;
  scroll?: boolean;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, replace, prefetch: _prefetch, scroll: _scroll, onClick, ...rest },
  ref,
) {
  const navigate = useNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    if (!href || /^([a-z]+:)?\/\//i.test(href) || href.startsWith("#")) return;
    event.preventDefault();
    navigate({ to: href, replace } as Parameters<ReturnType<typeof useNavigate>>[0]);
  };

  return <a ref={ref} href={href} onClick={handleClick} {...rest} />;
});

export default Link;

export function usePathname(): string {
  return useRouterState({ select: (s) => s.location.pathname });
}

export function useSearchParams(): URLSearchParams {
  const search = useRouterState({ select: (s) => s.location.searchStr });
  return new URLSearchParams(search ?? "");
}

export function useRouter() {
  const navigate = useNavigate();
  type NavOpts = Parameters<typeof navigate>[0];

  return {
    push: (href: string) => navigate({ to: href } as NavOpts),
    replace: (href: string) => navigate({ to: href, replace: true } as NavOpts),
    back: () => {
      if (typeof window !== "undefined") window.history.back();
    },
    forward: () => {
      if (typeof window !== "undefined") window.history.forward();
    },
    refresh: () => {
      if (typeof window !== "undefined") window.location.reload();
    },
    prefetch: (_href: string) => {},
  } satisfies Record<string, unknown> & { push: (href: string) => unknown } as {
    push: (href: string) => void;
    replace: (href: string) => void;
    back: () => void;
    forward: () => void;
    refresh: () => void;
    prefetch: (href: string) => void;
  };
}

export type { AnyRouter };
