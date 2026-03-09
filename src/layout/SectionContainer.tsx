import { SectionItem } from '@/components';
import { useSectionStore } from '@/context';

type SectionContainerProps = {
    className: string;
};

export function SectionContainer({ className = '' }: SectionContainerProps) {
    const { sections } = useSectionStore();

    return (
        <section className={className}>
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
