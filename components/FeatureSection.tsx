import RevealOnScroll from "@/components/RevealOnScroll";

type FeatureSectionProps = {
  title: string;
  description: string;
  orientation: "text-left" | "text-right";
  visual: React.ReactNode;
};

export default function FeatureSection({
  title,
  description,
  orientation,
  visual,
}: FeatureSectionProps) {
  const isTextLeft = orientation === "text-left";

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20">
      <RevealOnScroll className={isTextLeft ? "order-1" : "order-2"} variant="text">
        <h2 className="max-w-md text-4xl font-medium leading-tight tracking-tight text-zinc-900 sm:text-5xl">
          {title}
        </h2>
        <p className="mt-6 max-w-md text-base leading-8 text-zinc-600 sm:text-lg">{description}</p>
      </RevealOnScroll>
      <RevealOnScroll className={isTextLeft ? "order-2" : "order-1"} variant="image">
        {visual}
      </RevealOnScroll>
    </section>
  );
}
