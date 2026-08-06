import { Button } from "@components/ui/Button";
import { FooterColumn } from "@components/home/FooterColumn";
import { TOOLS } from "@constants/tools";
import { APP_NAME } from "@constants/app";
import {
  FOOTER_RESOURCE_LINKS,
  FOOTER_COMPANY_LINKS,
} from "@constants/footer";
import { cn } from "@utils/cn";
import { BoltIcon } from "@heroicons/react/24/solid";
import {
  FaYoutube,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export function FooterSection() {
  const primaryTool = TOOLS[0];

  return (
    <section
  aria-label="Site footer"
  className="relative border-t border-border pt-16 pb-16"
>
      {/* Background glow */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          "bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(139,92,246,0.10),transparent_70%)]",
        )}
      />

      <div className="mx-auto w-full max-w-screen-2xl px-8 xl:px-12">
       <div className="grid items-start grid-cols-1 gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr_1.2fr]">
       
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <BoltIcon className="h-5 w-5 text-accent" />
              <span className="text-2xl font-bold text-content-primary">
                {APP_NAME}
              </span>
            </div>

            <p className="max-w-sm text-sm leading-6 text-content-secondary">
              Create Better Content. Faster.
              <br />
              AI Powered.
              <br />
              Built for creators, loved by creators.
            </p>

            <div className="flex items-center gap-5 text-lg text-content-secondary">
              <FaYoutube className="cursor-pointer transition hover:text-red-500" />
              <FaInstagram className="cursor-pointer transition hover:text-pink-500" />
              <FaXTwitter className="cursor-pointer transition hover:text-white" />
              <FaLinkedin className="cursor-pointer transition hover:text-sky-500" />
              <a
  href="https://github.com/Rahul-Khatavkar/rahspire"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="GitHub Repository"
>
  <FaGithub className="cursor-pointer transition hover:text-content-primary" />
</a>
            </div>
          </div>

          {/* Columns */}
          <FooterColumn
            title="Tools"
            links={TOOLS.map((tool) => ({
              label: tool.name,
              href: tool.path,
            }))}
          />

          <FooterColumn
            title="Resources"
            links={FOOTER_RESOURCE_LINKS}
          />

          <FooterColumn
            title="Company"
            links={FOOTER_COMPANY_LINKS}
          />

          {/* CTA */}
          <div
            className={cn(
              "self-start rounded-2xl border border-border bg-surface/70 backdrop-blur-sm p-5",
              "flex flex-col gap-3"
            )}
          >
            <span className="text-xs font-medium text-accent">
              100% Free
            </span>

            <h3 className="text-lg font-semibold text-content-primary">
              No Login Required
            </h3>

            <p className="text-sm leading-7 text-content-secondary">
              Start creating amazing content in seconds.
            </p>

            <Button
              to={primaryTool.path}
              variant="primary"
              className="mt-1 w-full"
            >
              Start Now — It&apos;s Free
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}