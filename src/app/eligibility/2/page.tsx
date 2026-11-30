import { PageShell } from "@/components/SiteChrome";
import { Stepper } from "@/components/Stepper";
import { Button, Icon, SelectField, TextField } from "@/components/ui";

export default function EligibilityStep2() {
  return (
    <PageShell active="eligibility" borderedHeader className="bg-white">
      <section className="flex flex-col items-center px-6 py-10">
        <div className="flex w-full max-w-[853px] flex-col gap-6">
          <Stepper current={2} />
          <div className="flex flex-col gap-3">
            <h1 className="font-heavy text-[28px] leading-10 text-black text-balance">
              Tell us about your household
            </h1>
            <p className="text-lg leading-6 text-black text-pretty">
              Include everyone who lives with you and shares income. A rough
              estimate is fine. Enter 0 if you have no income right now.
            </p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row">
            <SelectField
              label="Number of adults and children in the household"
              value="0"
              options={["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"]}
              className="!min-w-0 sm:flex-1 sm:basis-0"
            />
            <TextField
              label="Total monthly household income (before taxes)"
              prefix={<Icon name="icon-money.svg" size={24} />}
              className="sm:flex-1 sm:basis-0"
            />
          </div>
          <div className="flex items-center justify-between pt-2">
            <Button href="/eligibility" variant="navy-outline">
              Back
            </Button>
            <Button href="/eligibility/3" variant="navy">Continue</Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
