import { ViewTransition } from "react";

export default function Template({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "route-forward",
        "nav-back": "route-back",
        default: "route-fade",
      }}
      exit={{
        "nav-forward": "route-forward",
        "nav-back": "route-back",
        default: "route-fade",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
