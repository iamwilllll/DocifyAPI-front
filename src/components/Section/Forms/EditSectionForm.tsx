import { useEffect } from 'react';
import { TextField, Button, IconButton } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import type { CreatedSectionOptions } from '@/types';
import { useEditSection, useGetSections } from '@/hooks';

type EditSectionFormProps = {
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
    sectionId: string;
};

export function EditSectionForm({ changeModalVisibility, sectionId }: EditSectionFormProps) {
    const { getSectionById } = useGetSections();
    const { editSection } = useEditSection();

    const { control, handleSubmit, formState, reset } = useForm<CreatedSectionOptions>({
        defaultValues: {
            sectionName: '',
            sectionDescription: '',
        },
    });

    useEffect(() => {
        async function loadSection() {
            const sectionData = await getSectionById({ sectionId });

            if (sectionData) {
                reset({
                    sectionName: sectionData.sectionName,
                    sectionDescription: sectionData.sectionDescription,
                });
            }
        }

        loadSection();
    }, [getSectionById, sectionId, reset]);

    const closeModal = () => changeModalVisibility(false);
    const onSubmit = async (updatedSectionData: CreatedSectionOptions) => {
        await editSection({ sectionId: sectionId, updatedSectionData });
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
                    rules={{ required: 'Section name is required' }}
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
                    rules={{ required: 'Description is required' }}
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
