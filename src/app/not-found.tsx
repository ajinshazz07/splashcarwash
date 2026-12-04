import Link from "next/link";
import { PageIntro } from "@/components/blocks";

export default function NotFound() {
  return (
    <>
      <PageIntro title="This page washed away.">
        <p>The link may be old. Start again from the home page.</p>
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 pb-24">
        <Link href="/" className="btn btn-wax">Go to the home page</Link>
      </div>
    </>
  );
}
