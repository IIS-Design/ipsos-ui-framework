import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function AccordionExample() {
  return (
    <div className="grid w-full gap-8 sm:grid-cols-2">
      <section>
        <h2 className="mb-2 text-base font-semibold">One section at a time</h2>
        <Accordion type="single" collapsible defaultValue="overview">
          <AccordionItem value="overview">
            <AccordionTrigger>Project overview</AccordionTrigger>
            <AccordionContent>
              Keep the research context and objectives together.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="team">
            <AccordionTrigger>Team and permissions</AccordionTrigger>
            <AccordionContent>
              Review the project team before sharing results.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="unavailable" disabled>
            <AccordionTrigger>Archived details</AccordionTrigger>
            <AccordionContent>Unavailable in this example.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
      <section>
        <h2 className="mb-2 text-base font-semibold">Several sections open</h2>
        <Accordion type="multiple" defaultValue={["scope"]}>
          <AccordionItem value="scope">
            <AccordionTrigger>Research scope</AccordionTrigger>
            <AccordionContent>
              Define the markets and audiences included.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="schedule">
            <AccordionTrigger>Schedule</AccordionTrigger>
            <AccordionContent>
              Align milestones and delivery dates with the team.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
