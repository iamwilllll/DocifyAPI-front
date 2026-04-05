import { TextField, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { SubmitButton } from '@/shared/components';
import { useCreateEndpoint } from '@/features/endpoint/hooks';
import type { CreateEndpointOptions } from '@/features/endpoint/types';

export function CreateEndpointForm({ sectionId }: { sectionId: string }) {
    const { createEndpoints } = useCreateEndpoint();
    const { control, handleSubmit, formState, reset } = useForm<CreateEndpointOptions>({
        defaultValues: { method: 'GET', URL: '', description: '', jsonSchema: '', _id: '', sectionId },
    });

    const onSubmit = async (data: CreateEndpointOptions) => {
        await createEndpoints({ ...data, sectionId });
        reset({ method: 'GET', URL: '', description: '', jsonSchema: '', _id: '', sectionId });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex size-full flex-col gap-8 rounded bg-white p-10 text-black"
        >
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-semibold">Create Endpoint</h2>

                <p className="text-sm text-gray-500">Add a new endpoint to this section.</p>
            </div>

            <div className="flex flex-col gap-6">
                <Controller
                    name="method"
                    control={control}
                    rules={{ required: 'HTTP method is required' }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            select
                            label="HTTP Method"
                            fullWidth
                            error={!!formState.errors.method}
                            helperText={formState.errors.method?.message}
                        >
                            <MenuItem value="GET">GET</MenuItem>
                            <MenuItem value="POST">POST</MenuItem>
                            <MenuItem value="PUT">PUT</MenuItem>
                            <MenuItem value="DELETE">DELETE</MenuItem>
                            <MenuItem value="PATCH"> PATCH</MenuItem>
                        </TextField>
                    )}
                />

                <Controller
                    name="URL"
                    control={control}
                    rules={{ required: 'Endpoint URL is required' }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Endpoint URL"
                            placeholder="/api/users"
                            fullWidth
                            error={!!formState.errors.URL}
                            helperText={formState.errors.URL?.message}
                        />
                    )}
                />

                <Controller
                    name="description"
                    control={control}
                    render={({ field }) => <TextField {...field} label="Description" fullWidth multiline rows={3} />}
                />

                <Controller
                    name="jsonSchema"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="JSON Schema"
                            placeholder='{"name": "wilfryn"}'
                            fullWidth
                            multiline
                            rows={3}
                        />
                    )}
                />
            </div>

            <div className="flex justify-end">
                <SubmitButton label="Create Endpoint" />
            </div>
        </form>
    );
}
