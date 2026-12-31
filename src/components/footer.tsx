import { buildInfo } from '../generated/buildInfo';

export function Footer() {
  return (
    <footer className="mt-8 w-full pt-4 pb-8 text-center text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">
      <div className="flex flex-col items-center text-center">
        <img
          src="/images/cyberswallow.svg"
          alt="cyberswallow"
          className="mb-3 h-16 w-28 object-contain dark:invert dark:hue-rotate-180"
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
