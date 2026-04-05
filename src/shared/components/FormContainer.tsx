import { useFormContext } from '@/shared/context';

type FormContainerProps = {
    className?: string;
};

export function FormContainer({ className }: FormContainerProps) {
    const { activeForm } = useFormContext();

    return (
        <div className={`border-primary-border flex items-center justify-center rounded border md:w-1/2 ${className}`}>
            {activeForm && <activeForm.component {...activeForm.props} />}
        </div>
    );
}
