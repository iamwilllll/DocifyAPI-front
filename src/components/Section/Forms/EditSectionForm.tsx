import { TextField, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import type { CreateSectionProps } from '../../../types';
import { useEditSection } from '../../../hooks';

type EditSectionFormProps = {
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
    id: string;
};

export function EditSectionForm({ changeModalVisibility, id }: EditSectionFormProps) {
    const { register, handleSubmit, formState, reset } = useForm<CreateSectionProps>();
    const { editSection } = useEditSection();

    const onSubmit = async (data: CreateSectionProps) => {
        await editSection(id, { sectionName: data.sectionName, sectionDescription: data.sectionDescription });
        reset();

        const cleaner = setTimeout(() => {
            changeModalVisibility((prev) => (prev ? false : true));
            clearTimeout(cleaner);
        }, 100);
    };

    return (
        <form
            className="flex size-150 flex-col items-center justify-center gap-3 rounded-xl bg-white p-5 text-black"
            onSubmit={handleSubmit(onSubmit)}
        >
            <h2 className="text-center text-3xl font-semibold">Edit section </h2>

            <TextField
                id="outlined-basic"
                label="Name"
                variant="outlined"
                className="w-9/10"
                error={!!formState.errors.sectionName}
                {...register('sectionName', {
                    required: { value: true, message: 'Section name is required' },
                    minLength: { value: 8, message: 'Section name is too sort' },
                })}
            />

            <TextField
                id="outlined-basic"
                label="Description"
                variant="outlined"
                className="w-9/10"
                error={!!formState.errors.sectionDescription}
                {...register('sectionDescription', {
                    required: { value: true, message: 'Section name is required' },
                    minLength: { value: 10, message: 'Section name is too sort' },
                })}
            />

            <Button variant="contained" type="submit" className="h-10 w-9/10">
                Edit section
            </Button>
        </form>
    );
}
