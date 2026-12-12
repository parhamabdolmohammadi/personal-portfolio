import { Suspense, type ReactNode } from "react";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, isAccessToken } from "@/lib/privateAccess";

/** True when this visitor opened the site through the secret link. */
export async function hasPrivateAccess() {
  const cookieStore = await cookies();
  return isAccessToken(cookieStore.get(ACCESS_COOKIE)?.value);
}

async function Gate({ children }: { children: ReactNode }) {
  return (await hasPrivateAccess()) ? children : null;
}

type SensitiveProps = {
  children: ReactNode;
  /** In lists: pass the item's isSensitive flag. Left out, it hides. */
  when?: boolean;
};

/**
 * Shows its children only to visitors who came through the secret link.
 * Everyone else gets nothing: the hidden content is never sent to them.
 *
 * `<Sensitive>…</Sensitive>` always hides. `<Sensitive when={item.isSensitive}>`
 * hides only when the flag is true, so items without the flag stay visible.
 */
export default function Sensitive(props: SensitiveProps) {
  const hide = "when" in props ? props.when === true : true;
  if (!hide) return props.children;
  return (
    <Suspense fallback={null}>
      <Gate>{props.children}</Gate>
    </Suspense>
  );
}
