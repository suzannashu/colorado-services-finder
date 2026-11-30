import { ProgramDirectory, type Category } from "@/components/ProgramDirectory";
import { FullBleed, PageShell } from "@/components/SiteChrome";
import { Button, Icon } from "@/components/ui";

const categories: Category[] = [
  {
    id: "early-learning",
    name: "Early learning",
    programs: [
      {
        title: "Colorado Universal Preschool Program (UPK)",
        body: "Provides free preschool for eligible Colorado children before kindergarten, with additional eligibility options for some younger children.",
        href: "/programs/upk",
        also: ["Child care"],
      },
      {
        title: "Early Head Start",
        body: "Supports pregnant women, infants and toddlers with early learning, health and family services.",
        href: "/browse",
        also: ["Mental health support"],
      },
      {
        title: "Early Intervention Colorado – IDEA Part C (Intake, Evaluation, Services)",
        body: "Provides evaluations and early support for infants and toddlers with developmental delays.",
        href: "/browse",
        also: ["Home visits"],
      },
      {
        title: "Head Start Preschool",
        body: "Offers early education, health, nutrition, and family support to eligible children ages 3 - 5.",
        href: "/browse",
        also: ["Financial support"],
      },
      {
        title: "Imagination Library",
        body: "Delivers free books to children to encourage early reading and a love of learning.",
        href: "/browse",
        also: [],
      },
      {
        title: "Incredible Years",
        body: "Helps parents build positive relationships and support children's behavior and social-emotional skills.",
        href: "/browse",
        also: ["Mental health support"],
      },
    ],
  },
  {
    id: "child-care",
    name: "Child care",
    programs: [
      {
        title: "Child Care Locator",
        body: "Helps families find and compare child care options that meet their needs.",
        href: "/browse",
        also: ["Early learning"],
      },
      {
        title: "Colorado Child Care Assistance Program (CCCAP)",
        body: "Helps eligible families pay for child care while they work, study or attend approved training.",
        href: "/browse",
        also: ["Financial support"],
      },
    ],
  },
  {
    id: "home-visitation",
    name: "Home visits",
    programs: [
      {
        title: "Child First",
        body: "Provides home-based support for young children and families to build healthy relationships and support development.",
        href: "/browse",
        also: ["Mental health support"],
      },
      {
        title: "Family Connects",
        body: "Provides nurse home visits, newborn care guidance and connections to community resources.",
        href: "/browse",
        also: ["Parenting support"],
      },
      {
        title: "Home Instruction for Parents of Preschool Youngsters (HIPPY)",
        body: "Helps parents support their child's early learning through home-based activities and education.",
        href: "/browse",
        also: ["Parenting support"],
      },
      {
        title: "Nurse-Family Partnership (NFP)",
        body: "Provides nurse home visits to first-time parents during pregnancy and their child's early years.",
        href: "/browse",
        also: ["Early learning"],
      },
      {
        title: "Parents as Teachers (PAT)",
        body: "Offers home visits, parenting guidance and resources to support children's health, learning and development.",
        href: "/browse",
        also: ["Early learning"],
      },
      {
        title: "SafeCare Colorado (SCC)",
        body: "Helps families build parenting skills, support child health and create safer homes.",
        href: "/browse",
        also: ["Parenting support"],
      },
    ],
  },
  {
    id: "parenting-support",
    name: "Parenting support",
    programs: [
      {
        title: "Circle of Parents / Circle of Fathers",
        body: "Connects parents and caregivers through peer support and parenting groups.",
        href: "/browse",
        also: [],
      },
      {
        title: "Colorado Fatherhood Program",
        body: "Helps fathers strengthen parenting skills and build positive relationships with their children.",
        href: "/browse",
        also: ["Financial support"],
      },
      {
        title: "Colorado Works – TANF",
        body: "Offers financial assistance and employment support to eligible families with children.",
        href: "/browse",
        also: ["Financial support"],
      },
      {
        title: "Nurturing Parents/Nurturing Fathers",
        body: "Helps parents and fathers build positive parenting skills and strengthen family relationships.",
        href: "/browse",
        also: [],
      },
    ],
  },
  {
    id: "food-and-nutrition",
    name: "Food and nutrition",
    programs: [
      {
        title:
          "Special Supplemental Nutrition Program for Women, Infants, and Children (WIC)",
        body: "Provides healthy foods, nutrition education and breastfeeding support for eligible women, infants and children.",
        href: "/browse",
        also: ["Family resource navigation"],
      },
      {
        title: "Supplemental Nutrition Assistance Program (SNAP)",
        body: "Provides monthly food benefits to eligible low-income individuals and families to help them buy groceries and meet nutritional needs.",
        href: "/browse",
        also: ["Financial support"],
      },
    ],
  },
  {
    id: "mental-health",
    name: "Mental health support",
    programs: [
      {
        title: "Early Childhood Mental Health Support Line",
        body: "Offers guidance to families and early childhood professionals on young children's social, emotional and behavioral needs.",
        href: "/browse",
        also: ["Family resource navigation"],
      },
    ],
  },
  {
    id: "family-resource-navigation",
    name: "Family resource navigation",
    programs: [
      {
        title: "Family Resource Centers",
        body: "Connect families with local resources, services and support, including help with basic needs, parenting and family well-being.",
        href: "/browse",
        also: ["Parenting support"],
      },
    ],
  },
];

export default function BrowsePage() {
  return (
    <PageShell active="browse">
      <FullBleed
        className="bg-[#e3f3ed] text-[#363a61]"
        innerClassName="flex flex-col gap-8 px-6 py-12 md:px-12 lg:h-[353px] lg:flex-row lg:items-center lg:justify-between lg:py-0 xl:px-32"
      >
        <div className="flex w-full flex-col gap-8 lg:w-[567px] lg:shrink-0">
          <div className="flex flex-col gap-2">
            <h1 className="max-w-[498px] text-balance font-heavy text-[32px] leading-[normal] md:text-[40px]">
              Explore programs that support your family
            </h1>
            <p className="text-pretty text-base leading-relaxed md:text-lg md:leading-[normal]">
              Each program has its own benefits, eligibility rules, and
              expectations. Review the details, or take the eligibility screener
              to see which ones fit your family.
            </p>
          </div>
          <Button href="/eligibility" variant="navy" className="w-fit !px-4">
            Check what I qualify for
            <Icon name="icon-east-white.svg" size={20} />
          </Button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hifi-browse-hero-illustration.png"
          alt=""
          width={714}
          height={293}
          className="h-auto w-full max-w-[714px] self-center object-contain lg:h-[293px] lg:min-w-0 lg:flex-1 lg:object-right"
        />
      </FullBleed>

      <section className="flex flex-col items-center py-[60px]">
        <div className="flex w-full max-w-[1160px] flex-col gap-8 px-6">
          <ProgramDirectory categories={categories} />
        </div>
      </section>
    </PageShell>
  );
}
