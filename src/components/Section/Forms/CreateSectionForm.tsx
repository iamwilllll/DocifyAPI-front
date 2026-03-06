import { TextField, Button } from '@mui/material';
import { useForm } from 'react-hook-form';

type CreateSectionProps = {
    sectionName: string;
    sectionDescription: string;
};

export function CreateSectionForm() {
    const { register, handleSubmit, formState } = useForm<CreateSectionProps>();

    const onSubmit = (data: CreateSectionProps) => {
        console.log(data);
    };
    return (
        <form
            className="flex size-150 flex-col items-center justify-center gap-3 rounded-xl bg-white p-5 text-black"
            onSubmit={handleSubmit(onSubmit)}
        >
            <h2 className="text-center text-3xl font-semibold">Create section </h2>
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

            <Button variant="contained" type="submit" className="h-10 w-9/10"  >
            Create section</Button>
        </form>
    );
}
