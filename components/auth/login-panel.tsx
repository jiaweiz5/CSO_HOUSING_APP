"use client";
//main login panel for students and CSO staff, 3 main things: 1) student login with email, 2) CSO login with phone number, 3) information panel on the left side of the screen
import {
  type FormEvent,
  type ReactNode,
  useState,
} from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type LoginMode = "student" | "cso"; //slider to switch between student and CSO login

const supabase = createClient();

function isValidEmail(email: string) { //Even when they enter the code to here, it would be treated as an ordinary text
  return (email.length <= 30 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)); //basic email validation check invalid: example: abc, abc@. 
}

async function sendStudentLink(email: string) { //sending the student verification link to the email provided, if the email is valid, it will send the link to the email, if not, it will throw an error
  const { data } = await supabase.auth.getSession(); //check if browswer aklready has a session, if so, sign out the user before sending the link to the email provided

  //session exist = sign out globally
  if (data.session) {
    const { error: signOutError } = await supabase.auth.signOut({
      scope: "global",
    });

    if (signOutError) {
      throw signOutError;
    }
  }

  //sending the magic link 
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${window.location.origin}/auth/confirm`,
    },
  });

  if (error) {
    throw error;
  }
}

export default function LoginPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<LoginMode>("student");
  const [email, setEmail] = useState("");
  const [staffPhone, setStaffPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const isStudent = mode === "student";

  const prompt = isStudent
    ? {
        eyebrow: "Welcome to CSO lockouts",
        heading: "Let's get you back in.",
        description: "Sign in to request help or manage your shift.",
      }
    : {
        eyebrow: "Lockout assistance",
        heading: "Welcome back.",
        description: "Sign in to manage your CSO shift.",
      };

        //student form sumbission 
  async function handleStudentSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault(); // prevent the browser from refreshing the page

    const normalizedEmail = email.trim().toLowerCase();
    //email cleaning before sending 
    if (!isValidEmail(normalizedEmail)) {
      setMessage(
        "Enter a valid email address, such as you@example.com.",
      );
      return;
    }

    setIsSending(true);
    setMessage("");
    //success/fail case 
    try {
      await sendStudentLink(normalizedEmail);
      setMessage(
        "Verification link sent. Check your email to continue.",
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not send the verification link.",
      );
    } finally {
      setIsSending(false);
    }
  }


    async function handleCsoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSending(true);
    setMessage("");

    try {
      const response = await fetch("/cso/api/lookup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: staffPhone,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "CSO lookup failed.");
      }

      console.log("CSO found:", result.cso);

      router.push("/cso/test");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to check the CSO roster.";

      console.error("[browser] CSO lookup failed:", errorMessage);
      setMessage(errorMessage);
    } finally {
      setIsSending(false);
    }
  }

  function switchMode(newMode: LoginMode) {
    setMode(newMode);
    setMessage("");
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
          <p className="eyebrow-blue">{prompt.eyebrow}</p>

          <h2 className="mt-5 text-4xl sm:text-5xl">
            {prompt.heading}
          </h2>

          <p className="mt-3 text-base text-muted-foreground">
            {prompt.description}
          </p>

          {/* Student / CSO slider */}
          <div
            className="mt-9 grid grid-cols-2 rounded-md bg-secondary p-1"
            role="tablist"
            aria-label="Login type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isStudent}
              onClick={() => switchMode("student")}
              className={`rounded-md px-4 py-3 text-sm font-semibold transition ${
                isStudent
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Student
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isStudent}
              onClick={() => switchMode("cso")}
              className={`rounded-md px-4 py-3 text-sm font-semibold transition ${
                !isStudent
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              CSO staff
            </button>
          </div>

          {isStudent ? (
            <form
              className="mt-10"
              onSubmit={handleStudentSubmit}
            >
              <label
                htmlFor="student-email"
                className="form-label"
              >
                Email address
              </label>

              <input
                id="student-email"
                name="email"
                type="email"
                maxLength={30} //30 word limit for email address prevent code input
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
                className="w-full rounded-md border border-input bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
              />

              <p className="mt-3 text-sm text-muted-foreground">
                Use an email you can open right now. No UCSD email required.
              </p>

              <button
                type="submit"
                disabled={isSending}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending
                  ? "Sending..."
                  : "Send verification link"}

                {!isSending && (
                  <span aria-hidden="true">→</span>
                )}
              </button>

              <div className="info-panel mt-6">
                <p className="text-sm font-semibold">
                  A secure link, not another password.
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  Open the link in your inbox to continue your request.
                </p>
              </div>
            </form>
          ) : (
            <form
              className="mt-10"
              onSubmit={handleCsoSubmit}
            >
              <label
                htmlFor="staff-phone"
                className="form-label"
              >
                CSO phone number
              </label>

              <input
                id="staff-phone"
                name="staffPhone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                value={staffPhone}
                onChange={(event) =>
                  setStaffPhone(event.target.value)
                }
                required
                className="w-full rounded-md border border-input bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
              />

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Continue
                <span aria-hidden="true">→</span>
              </button>

              <div className="info-panel mt-6">
                <p className="text-sm font-semibold">
                  For authorized CSO staff only
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                 Your phone number will be checked against the authorized CSO roster.
                </p>
              </div>
            </form>
          )}

          {message && (
            <p
              className="mt-5 rounded-md bg-secondary px-4 py-3 text-sm text-foreground"
              role="status"
            >
              {message}
            </p>
          )}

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