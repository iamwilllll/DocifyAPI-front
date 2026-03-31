import { useFormContext } from '@/context';

export function FormContainer() {
    const { activeForm } = useFormContext();

    return (
        <div className="border-border-section flex items-center justify-center rounded border lg:w-1/2">
            {activeForm && <activeForm.component {...activeForm.props} />}
        </div>
    );
}
