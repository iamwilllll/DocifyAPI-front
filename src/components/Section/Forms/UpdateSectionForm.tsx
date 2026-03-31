import { useEffect } from 'react';
import { TextField, Button } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import type { CreatedSectionOptions } from '@/types';
import { useUpdateSection, useGetSections } from '@/hooks';

type UpdateSectionFormProps = {
    sectionId: string;
};

export function UpdateSectionForm({ sectionId }: UpdateSectionFormProps) {
    const { getSectionById } = useGetSections();
    const { updateSection } = useUpdateSection();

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
                reset({ ...sectionData });
            }
        }

        loadSection();
    }, [getSectionById, sectionId, reset]);

    const onSubmit = async (updatedSectionData: CreatedSectionOptions) => {
        await updateSection({ sectionId: sectionId, updatedSectionData });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex size-full flex-col gap-8 rounded bg-white p-10 text-black"
        >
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
                <Button
                    variant="contained"
                    type="submit"
                    size="large"
                    sx={{
                        backgroundColor: 'var(--tertiary-bg)',
                        color: 'var(--tertiary-text)',
                        px: 4,
                        '&:hover': {
                            backgroundColor: 'rgba(20, 83, 45, 0.8)',
                        },
                    }}
                >
                    Update section
                </Button>
            </div>
        </form>
    );
}
