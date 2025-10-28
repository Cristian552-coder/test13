import React from "react";
import clsx from "clsx";

type Props = { children: React.ReactNode; className?: string };

export const Card: React.FC<Props> = ({ children, className = "" }) => (
  <div className={clsx("card", className)}>{children}</div>
);
export const CardHeader: React.FC<Props> = ({ children, className = "" }) => (
  <div className={clsx("card-pad pb-2", className)}>{children}</div>
);
export const CardTitle: React.FC<Props> = ({ children, className = "" }) => (
  <div className={clsx("text-base font-semibold text-slate-900", className)}>{children}</div>
);
export const CardContent: React.FC<Props> = ({ children, className = "" }) => (
  <div className={clsx("card-pad pt-2", className)}>{children}</div>
);

export default Card;
