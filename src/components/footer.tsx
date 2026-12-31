import { buildInfo } from '../generated/buildInfo';

export function Footer() {
  return (
    <footer className="mt-6 w-full pt-3 pb-7 text-center text-xs leading-relaxed text-slate-600 sm:mt-8 sm:pt-4 sm:pb-8 sm:text-[13px] 3xl:mt-10 3xl:pb-10 3xl:text-base 4xl:mt-12 4xl:pb-14 4xl:text-xl dark:text-slate-400">
      <div className="flex flex-col items-center text-center">
        <img
          src="/images/cyberswallow.svg"
          alt="cyberswallow"
          className="mb-3 h-14 w-24 object-contain sm:h-16 sm:w-28 3xl:h-20 3xl:w-36 4xl:h-28 4xl:w-48 dark:invert dark:hue-rotate-180"
        />
        <p>
          Version{' '}
          <strong className="font-bold text-slate-900 dark:text-slate-100">
            {`${buildInfo.version}-${buildInfo.commitId}`}
          </strong>{' '}
          (built{' '}
          <strong className="font-bold text-slate-900 dark:text-slate-100">
            {buildInfo.buildMonth}
          </strong>
          )
        </p>
        <p>Copyright © 2026 Alex Yuan. All rights reserved.</p>
        <p>Hosted by ProjektAcceltra Computing Infrastructure</p>
      </div>
    </footer>
  );
}
