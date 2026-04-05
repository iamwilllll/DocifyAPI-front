import { SectionItem } from '@/components';
import { useSectionStore } from '@/context';

export function SectionContainer({ className = '' }: { className: string }) {
    const { sections } = useSectionStore();

    return (
        <section className={className}>
            {sections.length === 0 && (
                <p className="text-secondary-text text-center">No sections available. Please add a new section.</p>
            )}

            {sections.map((section, index) => (
                <SectionItem
                    key={index}
                    sectionId={section._id.toString()}
                    name={section.sectionName}
                    description={section.sectionDescription}
                    endpoints={section.endpoints}
                />
            ))}
        </section>
    );
}
