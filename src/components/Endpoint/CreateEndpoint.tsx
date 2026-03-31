import { CreateEndpointForm } from '@/components';
import { useFormContext } from '@/context';

type CreateEndpointProps = {
    sectionId: string;
};

export function CreateEndpoint({ sectionId }: CreateEndpointProps) {
    const { setActiveForm } = useFormContext();

    return (
        <>
            <button
                className="border-border-section bg-bg-section-header text-secondary-text h-10 w-full rounded font-semibold transition hover:scale-101"
                onClick={() => setActiveForm({ component: CreateEndpointForm, props: { sectionId } })}
            >
                Create new endpoint
            </button>
        </>
    );
}
