import Link from "next/link";

import { BackgroundGrid } from "@/components/ui/BackgroundGrid";
import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import { getGlobal } from "@/lib/strapi/api";

export default async function NotFound() {
  const global = await getGlobal();

  return (
    <section
      data-theme="dark"
      data-nav-theme="dark"
      className="relative -mt-(--spacing-nav) flex min-h-svh flex-col justify-end pt-32 pb-16"
    >
      <BackgroundGrid />
      <div className="container-site relative z-[1] flex flex-col items-start gap-8">
        <p className="type-display" aria-hidden="true">
          404
        </p>
        <h1 className="max-w-[24ch] type-h2">{global?.notFoundHeading ?? "Page not found."}</h1>
        {global?.notFoundText && <p className="max-w-[60ch] text-muted">{global.notFoundText}</p>}
        <Link href="/" className="group -m-3 p-3 type-button">
          <UnderlineLabel>{global?.notFoundLinkLabel ?? "Return home →"}</UnderlineLabel>
        </Link>
      </div>
    </section>
  );
}
