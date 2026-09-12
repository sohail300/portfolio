import { Reveal } from "./reveal";

const socialLinkClassName =
  "group border-line bg-paper-glass-soft hover:border-line-2 hover:bg-paper-glass-strong focus-visible:ring-ring/35 text-ink-2 hover:text-foreground inline-flex h-10 items-center gap-1.5 rounded-full border py-1.5 pr-3 pl-1.5 text-[0.76rem] leading-none font-[620] shadow-[0_0_1px_0_oklch(0_0_0_/_0.12),0_10px_22px_-18px_oklch(0_0_0_/_0.2)] transition-all duration-200 hover:-translate-y-px focus-visible:ring-3 focus-visible:outline-none";

const iconWrapperClassName =
  "text-foreground/75 grid size-7 place-items-center rounded-full bg-[oklch(0.24_0.022_252_/_0.055)] transition-colors duration-200 [&_svg]:size-3.5";

export function Footer() {
  return (
    <footer id="contact" className="relative px-0 pt-2 pb-12">
      <div data-slot="page-container" className="mx-auto w-full max-w-[88rem] px-[clamp(1.25rem,3vw,2rem)]">
        <div
          aria-hidden="true"
          className="h-px w-full bg-[linear-gradient(90deg,transparent,var(--line-2)_18%,var(--line-2)_82%,transparent)] opacity-80 mb-[clamp(2rem,5vw,4rem)]"
        />
        <Reveal
          mode="view"
          className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] md:items-start md:gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,27rem)] lg:gap-x-8"
        >
          <h2 className="font-display font-[620] tracking-[-0.05em] text-balance text-[clamp(1.8rem,3.6vw,2.6rem)] leading-[0.98] text-foreground m-0 max-w-none md:max-w-[12ch]">
            have an idea and need a hand? <br />
            <a
              className="text-portfolio-pink-ink hover:text-foreground mt-1.5 inline-block underline transition-colors"
              href="mailto:sohailatwork10@gmail.com"
            >
              let&apos;s talk!
            </a>
            <br />
          </h2>
          <div className="flex max-w-[34rem] flex-col items-start gap-4 md:max-w-[22rem] md:items-end md:self-start md:justify-self-end lg:max-w-[34rem]">
            <nav aria-label="Social links" className="flex flex-wrap gap-2.5 md:justify-end">
              <a
                href="https://www.linkedin.com/in/sohailcodes/"
                target="_blank"
                rel="noreferrer noopener"
                className={socialLinkClassName}
                aria-label="Open linkedin"
              >
                <span aria-hidden="true" className={`${iconWrapperClassName} group-hover:bg-portfolio-sky group-hover:text-foreground`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.7 8.9h-3.4v11h3.4v-11ZM5 7.4c1.1 0 1.9-.8 1.9-1.8S6.1 3.8 5 3.8s-1.9.8-1.9 1.8.8 1.8 1.9 1.8Zm14.4 6.2c0-3.3-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.9H8.4v11h3.4v-5.5c0-1.5.3-2.9 2.1-2.9s2 1.6 2 3v5.4h3.4v-6.3Z" />
                  </svg>
                </span>
                <span>linkedin</span>
              </a>
              <a
                href="https://twitter.com/sohail_posts"
                target="_blank"
                rel="noreferrer noopener"
                className={socialLinkClassName}
                aria-label="Open x"
              >
                <span aria-hidden="true" className={`${iconWrapperClassName} group-hover:bg-foreground group-hover:text-background`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14.2 10.5 21.1 3h-1.7l-6 6.5L8.6 3H3.1l7.2 9.7L3.1 21h1.7l6.3-7.2 5.1 7.2h5.6l-7.6-10.5Zm-2.2 2.4-.7-1L5.5 4.3h2.3l4.7 6.3.7 1 6.1 8.1H17l-5-6.8Z" />
                  </svg>
                </span>
                <span>x</span>
              </a>
              <a
                href="https://github.com/sohail300"
                target="_blank"
                rel="noreferrer noopener"
                className={socialLinkClassName}
                aria-label="Open github"
              >
                <span aria-hidden="true" className={`${iconWrapperClassName} group-hover:bg-portfolio-lilac group-hover:text-foreground`}>
                  <svg viewBox="0 0 98 96" fill="currentColor" aria-hidden="true">
                    <path d="M41.4395 69.3848C28.8066 67.8535 19.9062 58.7617 19.9062 46.9902C19.9062 42.2051 21.6289 37.0371 24.5 33.5918C23.2559 30.4336 23.4473 23.7344 24.8828 20.959C28.7109 20.4805 33.8789 22.4902 36.9414 25.2656C40.5781 24.1172 44.4062 23.543 49.0957 23.543C53.7852 23.543 57.6133 24.1172 61.0586 25.1699C64.0254 22.4902 69.2891 20.4805 73.1172 20.959C74.457 23.543 74.6484 30.2422 73.4043 33.4961C76.4668 37.1328 78.0937 42.0137 78.0937 46.9902C78.0937 58.7617 69.1934 67.6621 56.3691 69.2891C59.623 71.3945 61.8242 75.9883 61.8242 81.252L61.8242 91.2051C61.8242 94.0762 64.2168 95.7031 67.0879 94.5547C84.4102 87.9512 98 70.6289 98 49.1914C98 22.1074 75.9883 6.69539e-07 48.9043 4.309e-07C21.8203 1.92261e-07 -1.9479e-07 22.1074 -4.3343e-07 49.1914C-6.20631e-07 70.4375 13.4941 88.0469 31.6777 94.6504C34.2617 95.6074 36.75 93.8848 36.75 91.3008L36.75 83.6445C35.4102 84.2188 33.6875 84.6016 32.1562 84.6016C25.8398 84.6016 22.1074 81.1563 19.4277 74.7441C18.375 72.1602 17.2266 70.6289 15.0254 70.3418C13.877 70.2461 13.4941 69.7676 13.4941 69.1934C13.4941 68.0449 15.4082 67.1836 17.3223 67.1836C20.0977 67.1836 22.4902 68.9063 24.9785 72.4473C26.8926 75.2227 28.9023 76.4668 31.2949 76.4668C33.6875 76.4668 35.2187 75.6055 37.4199 73.4043C39.0469 71.7773 40.291 70.3418 41.4395 69.3848Z" />
                  </svg>
                </span>
                <span>github</span>
              </a>
              <a href="mailto:sohailatwork10@gmail.com" className={socialLinkClassName} aria-label="Open email">
                <span aria-hidden="true" className={`${iconWrapperClassName} group-hover:bg-portfolio-peach group-hover:text-foreground`}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth={2} />
                    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                </span>
                <span>email</span>
              </a>
            </nav>
            <div className="text-foreground flex items-center gap-1.5 text-[0.96rem] leading-[1.3] font-[560]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="text-ink-3 size-4 shrink-0"
              >
                <path
                  d="M12 21s7-7.58 7-12a7 7 0 1 0-14 0c0 4.42 7 12 7 12Z"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth={1.6} />
              </svg>
              India
              <svg
                viewBox="0 0 36 24"
                width="18"
                height="12"
                role="img"
                aria-label="Flag of India"
                className="rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
              >
                <rect width="36" height="8" y="0" fill="#FF9933" />
                <rect width="36" height="8" y="8" fill="#FFFFFF" />
                <rect width="36" height="8" y="16" fill="#138808" />
                <circle cx="18" cy="12" r="3.2" fill="none" stroke="#000080" strokeWidth="0.5" />
                <circle cx="18" cy="12" r="0.5" fill="#000080" />
                {Array.from({ length: 24 }).map((_, i) => (
                  <line
                    key={i}
                    x1="18"
                    y1="12"
                    x2={18 + 3.2 * Math.cos((i * Math.PI) / 12)}
                    y2={12 + 3.2 * Math.sin((i * Math.PI) / 12)}
                    stroke="#000080"
                    strokeWidth="0.25"
                  />
                ))}
              </svg>
            </div>
            <p className="text-ink-2 max-w-[31ch] text-[0.98rem] leading-[1.55] text-pretty md:text-right">
              best fit: full-stack web apps, ai-powered products, freelance builds that need to ship fast.
            </p>
          </div>
        </Reveal>
        <div className="border-line text-ink-3 mt-11 flex flex-row flex-wrap justify-end gap-x-4 gap-y-3 border-t pt-4 text-[0.75rem] tracking-[0.08em] uppercase">
          <div>© 2026 Sohail</div>
          <div>|</div>
          <div>v2026.09</div>
        </div>
      </div>
    </footer>
  );
}
