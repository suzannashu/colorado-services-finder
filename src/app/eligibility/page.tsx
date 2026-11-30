import { PageShell } from "@/components/SiteChrome";
import { Stepper } from "@/components/Stepper";
import { Button, TextField } from "@/components/ui";

export default function EligibilityStep1() {
  return (
    <PageShell active="eligibility" borderedHeader className="bg-white">
      <section className="flex flex-col items-center px-6 py-10">
        <div className="flex w-full max-w-[853px] flex-col gap-6">
          <Stepper current={1} />
          <div className="flex flex-col gap-3">
            <h1 className="font-heavy text-[28px] leading-10 text-black text-balance">
              Tell us a little about yourself
            </h1>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row">
            <TextField
              label="First name"
              className="sm:flex-1 sm:basis-0"
            />
            <TextField
              label="Last name"
              className="sm:flex-1 sm:basis-0"
            />
          </div>
          <div className="flex flex-col gap-6 sm:flex-row">
            <TextField
              label="Zip code"
              className="sm:flex-1 sm:basis-0"
            />
            <span className="hidden sm:block sm:flex-1 sm:basis-0" />
          </div>
          <div className="flex items-center justify-between pt-2">
            <span />
            <Button href="/eligibility/2" variant="navy">Continue</Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
