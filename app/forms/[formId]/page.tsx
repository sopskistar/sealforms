import Link from "next/link";
import { SubmissionForm } from "./submission-form";

type PublicFormPageProps = {
  params: Promise<{ formId: string }>;
};

export default async function PublicFormPage({ params }: PublicFormPageProps) {
  const { formId } = await params;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">
          ← Back to home
        </Link>

        <section className="mt-8">
          <p className="text-sm font-medium text-teal-700">Public feedback form</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            Spring launch feedback
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Tell us what would make the next release genuinely better.
          </p>
        </section>

        <div className="mt-6">
          <SubmissionForm formId={formId} />
        </div>
      </div>
    </main>
  );
}
