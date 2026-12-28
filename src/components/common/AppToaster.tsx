import React from "react";
import { Toaster, toast as sonnerToast } from "sonner";
import {
  LuCircleCheck,
  LuInfo,
  LuTriangleAlert,
  LuCircleX,
  LuLoaderCircle,
} from "react-icons/lu";
import { AppToasterProps } from "./AppToaster.types";

const baseToastClass =
  "group relative flex w-full max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm backdrop-blur-xl transition-all";

export const AppToaster: React.FC<AppToasterProps> = ({
  position = "top-right",
}) => {
  return (
    <Toaster
      position={position}
      expand={false}
      richColors={false}
      closeButton={false}
      duration={3500}
      offset={20}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: `${baseToastClass} border-[#e6e0f0] bg-white/95 text-[#14131a] shadow-[0_18px_50px_rgba(20,19,26,0.12)]`,
          content: "flex-1 min-w-0",
          title: "text-sm font-semibold leading-tight text-[#14131a]",
          description: "mt-0.5 text-xs leading-snug text-[#645d75]",
        },
      }}
      icons={{
        success: (
          <LuCircleCheck className="h-5 w-5 shrink-0 text-emerald-600" />
        ),
        info: <LuInfo className="h-5 w-5 shrink-0 text-[#5b46f6]" />,
        warning: (
          <LuTriangleAlert className="h-5 w-5 shrink-0 text-amber-500" />
        ),
        error: <LuCircleX className="h-5 w-5 shrink-0 text-rose-600" />,
        loading: (
          <LuLoaderCircle className="h-5 w-5 shrink-0 animate-spin text-[#7656a5]" />
        ),
      }}
    />
  );
};

export const appToast = {
  success: (title: string, description?: string) =>
    sonnerToast.success(title, {
      description,
      classNames: {
        toast: `${baseToastClass} border-emerald-200 bg-white/95 text-emerald-950 shadow-[0_18px_45px_rgba(16,185,129,0.14)]`,
        content: "flex-1 min-w-0",
        title: "text-sm font-semibold leading-tight text-emerald-950",
        description: "mt-0.5 text-xs leading-snug text-emerald-700",
      },
    }),

  info: (title: string, description?: string) =>
    sonnerToast.info(title, {
      description,
      classNames: {
        toast: `${baseToastClass} border-[#5b46f6]/25 bg-white/95 text-[#1f1b2e] shadow-[0_18px_45px_rgba(91,70,246,0.14)]`,
        content: "flex-1 min-w-0",
        title: "text-sm font-semibold leading-tight text-[#1f1b2e]",
        description: "mt-0.5 text-xs leading-snug text-[#5c5473]",
      },
    }),

  warning: (title: string, description?: string) =>
    sonnerToast.warning(title, {
      description,
      classNames: {
        toast: `${baseToastClass} border-amber-200 bg-white/95 text-amber-950 shadow-[0_18px_45px_rgba(245,158,11,0.14)]`,
        content: "flex-1 min-w-0",
        title: "text-sm font-semibold leading-tight text-amber-950",
        description: "mt-0.5 text-xs leading-snug text-amber-700",
      },
    }),

  error: (title: string, description?: string) =>
    sonnerToast.error(title, {
      description,
      classNames: {
        toast: `${baseToastClass} border-rose-200 bg-white/95 text-rose-950 shadow-[0_18px_45px_rgba(244,63,94,0.14)]`,
        content: "flex-1 min-w-0",
        title: "text-sm font-semibold leading-tight text-rose-950",
        description: "mt-0.5 text-xs leading-snug text-rose-700",
      },
    }),

  loading: (title: string, description?: string) =>
    sonnerToast.loading(title, { description }),

  dismiss: (id?: string | number) => sonnerToast.dismiss(id),
};
