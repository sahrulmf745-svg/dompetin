import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function NavbarServer() {
  let email: string | null = null;

  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    try {
      const supabase = await createClient();
      const { data } = await supabase.auth.getClaims();
      const claimEmail = data?.claims?.email;
      if (typeof claimEmail === "string") {
        email = claimEmail;
      }
    } catch {
      email = null;
    }
  }

  return <Navbar key={email ?? "anon"} initialEmail={email} />;
}
