import { useFormContext } from '@/shared/context';
import { CreateEndpointForm } from '@/features/endpoint/forms';

type CreateEndpointProps = {
    sectionId: string;
};

export function CreateEndpoint({ sectionId }: CreateEndpointProps) {
    const { setActiveForm } = useFormContext();

    return (
        <>
            <button
                className="border-primary-border bg-tertiary-bg text-tertiary-text hover:bg-tertiary-bg/80 h-10 w-full rounded font-semibold uppercase transition"
                onClick={() => setActiveForm({ component: CreateEndpointForm, props: { sectionId } })}
            >
                Create new endpoint
            </button>
        </>
    );
}
