import Image from "next/image";
import { createClient } from '@supabase/supabase-js'
import AuthButton from "./components/auth-button"
import CustParent from "./components/cust-parent"
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default async function Home() {
  // Create a single supabase client for interacting with your database
  const supabase = createClient(supabaseUrl, supabaseKey)
  const { data, error } = await supabase
    .from('cust')
    .select(`
    ncust,
    NAME,
    FULLNAME,
    IPN,
    ADR,
    SITY,
    EDROPU,
    ZIPCODE,
    POSTADR,
    OBL,
    pax (
      NPAX,
      DAYPAX,
      SUMPAX
    )
  `)
  if (error) {
    console.error(error)
    return null
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <AuthButton />
          <div className="h-200">
            <CustParent data={data}  />
          </div>
       
        </div>
       
      </main>
    </div>
  );
}
