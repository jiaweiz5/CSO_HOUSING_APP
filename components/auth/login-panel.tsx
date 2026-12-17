"use client";
//main login panel for students and CSO staff, 3 main things: 1) student login with email, 2) CSO login with phone number, 3) information panel on the left side of the screen
import { type ReactNode } from "react";

export default function LoginPanel() {
  function handleGoogleSignIn() {
    // TODO: Implement Supabase Google OAuth after configuring the provider.
  }

  //swithcing between student and CSO login  
  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.9fr)] lg:items-stretch lg:gap-16">
      {/* Left information panel */}
      <div className="panel-dark hidden min-h-[560px] flex-col justify-between p-8 lg:flex lg:p-14">
        <div>
          <p className="eyebrow-gold text-xs font-semibold uppercase tracking-[0.08em]">
            Housing support
          </p>

          <h1 className="mt-16 max-w-xl text-5xl leading-[0.98] text-white sm:text-6xl lg:text-7xl">
            Locked out?
            <br />
            We&apos;re here.
          </h1>

          <p className="mt-10 max-w-lg text-lg text-white/75">
            Request a lockout assist from the CSOs on duty.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          <div className="h-1 w-16 bg-[hsl(var(--gold))]" />

          <div className="grid gap-6">
            <FeatureStep
              number="01"
              title="Verify your email"
            >
              Students, family, roommates and subleases.
            </FeatureStep>

            <FeatureStep
              number="02"
              title="Tell us where you are"
            >
              Choose your building and share your room details.
            </FeatureStep>

            <FeatureStep
              number="03"
              title="Follow your place in line"
            >
              See a live queue while a CSO responds.
            </FeatureStep>
          </div>
        </div>
      </div>

      {/* Right login panel */}
      <div className="panel flex items-center p-6 sm:p-10 lg:p-12">
        <div className="w-full">
          <p className="eyebrow-blue">Welcome to CSO lockouts</p>

          <h2 className="mt-5 text-4xl sm:text-5xl">
            Let&apos;s get you back in.
          </h2>

          <p className="mt-3 text-base text-muted-foreground">
            Sign in to request help or manage your shift.
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Continue with Google
              <span aria-hidden="true">→</span>
            </button>

            <p className="mt-3 text-sm text-muted-foreground">
              Continue with a Google account to verify your email and request help.
            </p>

            <div className="info-panel mt-6">
              <p className="text-sm font-semibold">
                Need help signing in?
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                If you don&apos;t have a Google account, call our lock out
                assistance phone number.
              </p>
            </div>
          </div>

          <p className="mt-10 text-xs leading-5 text-muted-foreground">
            This is not an emergency service. For emergencies, call 911.
            For other inquiries about housing affairs, contact HDH.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeatureStep({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[56px_1fr] gap-4">
      <span className="text-lg font-semibold text-[hsl(var(--gold))]">
        {number}
      </span>

      <div>
        <p className="font-semibold text-white">{title}</p>
        <p className="mt-1 text-sm text-white/70">
          {children}
        </p>
      </div>
    </div>
  );
}
