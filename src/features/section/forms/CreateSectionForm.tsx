import { TextField, Button } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useCreateSection } from '@/features/section/hooks';
import type { SectionOptionsT } from '@/features/section/types';

export function CreateSectionForm() {
    const { createSection } = useCreateSection();
    const { control, handleSubmit, formState, reset } = useForm<SectionOptionsT>({
        defaultValues: { sectionName: '', sectionDescription: '' },
    });

    const onSubmit = async (sectionData: SectionOptionsT) => {
        await createSection(sectionData);
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex size-full flex-col gap-8 rounded bg-white p-10 text-black"
        >
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-semibold tracking-tight">Create Section</h2>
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
                    Create Section
                </Button>
            </div>
        </form>
    );
}
