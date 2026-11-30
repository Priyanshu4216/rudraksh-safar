import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export interface SimpleFaqItem {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

interface FaqAccordionProps {
  faqs: SimpleFaqItem[];
  lang?: 'en' | 'hi';
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ faqs, lang = 'en' }) => {
  const isHi = lang === 'hi';

  return (
    <Accordion type="single" collapsible className="w-full space-y-2.5">
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id}
          className="rounded-xl border border-border bg-card px-4"
        >
          <AccordionTrigger className="text-left font-semibold text-sm md:text-base text-foreground hover:no-underline py-4">
            {isHi ? faq.questionHi : faq.questionEn}
          </AccordionTrigger>
          <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
            {isHi ? faq.answerHi : faq.answerEn}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
