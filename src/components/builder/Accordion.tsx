import { Fragment } from "react";
import { productsForStep, steps } from "@/data/catalog";
import { useBuilderStore } from "@/store/useBuilderStore";
import { StepHeader } from "./StepHeader";
import { ProductCard } from "./ProductCard";
import { NextStepButton } from "./NextStepButton";

export const Accordion = () => {
  const openStep = useBuilderStore((s) => s.openStep);
  const setOpenStep = useBuilderStore((s) => s.setOpenStep);

  return (
    <div className="flex flex-col gap-4">
      {steps.map((step, index) => {
        const isOpen = step.id === openStep;
        const stepProducts = productsForStep(step.id);
        const nextStep = steps[index + 1];

        return (
          <section
            key={step.id}
            className="overflow-hidden rounded-card border border-line bg-surface shadow-card"
          >
            <StepHeader
              step={step}
              open={isOpen}
              totalSteps={steps.length}
              onToggle={() => setOpenStep(isOpen ? null : step.id)}
            />

            {isOpen && (
              <div className="border-t border-line px-4 pb-5 pt-4 sm:px-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                  {stepProducts.map((product) => (
                    <Fragment key={product.id}>
                      <ProductCard product={product} />
                    </Fragment>
                  ))}
                </div>

                {nextStep && (
                  <div className="mt-4 flex justify-center">
                    <NextStepButton
                      nextStepTitle={nextStep.title}
                      onClick={() => setOpenStep(nextStep.id)}
                    />
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
