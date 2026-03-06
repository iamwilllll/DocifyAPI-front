import SectionItem from '../components/Section/SectionItem';
import { useSectionStore } from '../context';

type SectionContainerProps = {
    className: string;
};

export function SectionContainer({ className = '' }: SectionContainerProps) {
    const { sections } = useSectionStore();

    return (
        <section className={`${className}`}>
            {sections.map((section, index) => (
                <SectionItem
                    key={index}
                    id={section._id.toString()}
                    name={section.sectionName}
                    description={section.sectionDescription}
                    endpoints={section.endpoints}
                />
            ))}
        </section>
    );
}
