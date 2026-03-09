import { TextField, Button, IconButton } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import type { CreateSectionProps } from '../../../types';
import { useEditSection } from '../../../hooks';

type EditSectionFormProps = {
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
    id: string;
};

export function EditSectionForm({ changeModalVisibility, id }: EditSectionFormProps) {
    const { control, handleSubmit, formState, reset } = useForm<CreateSectionProps>({
        defaultValues: { sectionName: '', sectionDescription: '' },
    });

    const { editSection } = useEditSection();

    const closeModal = () => changeModalVisibility(false);

    const onSubmit = async (data: CreateSectionProps) => {
        await editSection(id, {
            sectionName: data.sectionName,
            sectionDescription: data.sectionDescription,
        });

        changeModalVisibility(false);
        reset();
    };
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex w-162.5 max-w-[90vw] flex-col gap-8 rounded-3xl bg-white p-10 text-black shadow-2xl"
        >
            <IconButton onClick={closeModal} className="absolute! top-5 right-5">
                x
            </IconButton>

            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-semibold tracking-tight">Update Section</h2>
                <p className="text-sm text-gray-500">Organize your API endpoints by grouping them into sections.</p>
            </div>

            <div className="flex flex-col gap-6">
                <Controller
                    name="sectionName"
                    control={control}
                    rules={{
                        required: 'Section name is required',
                        minLength: { value: 8, message: 'Section name is too short' },
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Section Name"
                            fullWidth
                            size="medium"
                            error={!!formState.errors.sectionName}
                            helperText={formState.errors.sectionName?.message}
                        />
                    )}
                />

                <Controller
                    name="sectionDescription"
                    control={control}
                    rules={{
                        required: 'Description is required',
                        minLength: { value: 10, message: 'Description is too short' },
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Description"
                            fullWidth
                            multiline
                            rows={4}
                            error={!!formState.errors.sectionDescription}
                            helperText={formState.errors.sectionDescription?.message}
                        />
                    )}
                />
            </div>

            <div className="flex justify-end">
                <Button variant="contained" type="submit" size="large" className="px-8">
                    Update section
                </Button>
            </div>
        </form>
    );
}
