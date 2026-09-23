import { ChevronDown } from "lucide-react";
import { useState } from "react";

type ProcessStep = {
    title: string;
    description: string;
};

type ProcessAccordionProps = {
    steps: ProcessStep[];
    defaultOpenIndex?: number;
};

export default function ProcessAccordion({ steps, defaultOpenIndex = 0 }: ProcessAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

    return (
        <div className="border-t border-[#071422]">
            {steps.map((step, index) => {
                const isOpen = openIndex === index;

                return (
                    <div key={step.title} className="border-b border-[#071422]">
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`process-step-${index}`}
                            onClick={() => setOpenIndex(isOpen ? null : index)}
                            className="flex w-full items-center justify-between gap-6 py-5 text-left"
                        >
                            <span className="text-md font-bold uppercase tracking-[0.14em] md:text-xl">
                                {index + 1}. {step.title}
                            </span>
                            <ChevronDown
                                aria-hidden="true"
                                className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                                size={20}
                            />
                        </button>
                        {isOpen && (
                            <div id={`process-step-${index}`} className="max-w-3xl pb-6 pr-10 text-base leading-8">
                                {step.description}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}