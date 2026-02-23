import { ReactNode } from "react";

export default function Card({
  title,
  right,
  children,
  className = "",
}: {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "rounded-2xl border border-slate-200 bg-white/80 backdrop-blur shadow-[0_1px_0_0_rgba(15,23,42,0.03),0_12px_30px_-20px_rgba(15,23,42,0.35)] " +
        className
      }
    >
      {(title || right) && (
        <div className="flex items-center justify-between px-6 pt-5">
          {title ? <h3 className="text-sm font-semibold text-slate-900">{title}</h3> : <div />}
          {right ? <div className="text-xs text-slate-500">{right}</div> : null}
        </div>
      )}
      <div className="px-6 pb-5 pt-4">{children}</div>
    </div>
  );
}
