import Link from "next/link";
import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldSeparator } from "@/components/ui/field";

import { GoogleButton } from "./google-button";

type AuthCardProps = {
  title: string;
  description: string;
  redirectTo: string;
  footer: { text: string; linkLabel: string; href: string };
  children: ReactNode;
};

export function AuthCard({ title, description, redirectTo, footer, children }: AuthCardProps) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>
          <h1 className="text-2xl font-bold">{title}</h1>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <GoogleButton redirectTo={redirectTo} />
        <FieldSeparator className="**:data-[slot=field-separator-content]:bg-card">or use your email</FieldSeparator>
        {children}
      </CardContent>
      <CardFooter className="justify-center gap-1 text-sm text-muted-foreground">
        {footer.text}
        <Link href={footer.href} className="font-medium text-primary underline-offset-4 hover:underline">
          {footer.linkLabel}
        </Link>
      </CardFooter>
    </Card>
  );
}
