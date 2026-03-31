import { TextField, Button, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import type { EndpointOptions } from '@/types';
import { useUpdateEndpoint, useGetEndpoint } from '@/hooks';
import { useEffect } from 'react';

type updateEndpointFormProps = {
    endpointId: string;
    sectionId: string;
};

export function UpdateEndpointForm({ endpointId, sectionId }: updateEndpointFormProps) {
    const { updateEndpoint } = useUpdateEndpoint();
    const { getEndpointById } = useGetEndpoint();

    const { control, handleSubmit, formState, reset } = useForm<EndpointOptions>({
        defaultValues: { method: 'GET', URL: '', description: '', jsonSchema: '' },
    });

    useEffect(() => {
        async function loadSection() {
            const endpointData = await getEndpointById({ sectionId, endpointId });

            if (endpointData) {
                reset({
                    ...endpointData,
                    jsonSchema: endpointData.jsonSchema ? JSON.stringify(endpointData.jsonSchema, null, 2) : '',
                });
            }
        }

        loadSection();
    }, [getEndpointById, sectionId, endpointId, reset]);

    const onSubmit = async (data: EndpointOptions) => {
        await updateEndpoint({
            endpointId: endpointId,
            sectionId,
            updatedEndpointData: data,
        });
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="relative flex size-full flex-col gap-8 rounded bg-white p-10 text-black"
        >
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-semibold tracking-tight">Update Endpoint</h2>
                <p className="text-sm text-gray-500">Update this endpoint configuration.</p>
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
                            <MenuItem value="PATCH">PATCH</MenuItem>
                            <MenuItem value="DELETE">DELETE</MenuItem>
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
                    render={({ field }) => <TextField {...field} label="JSON Schema" fullWidth multiline rows={3} />}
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
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
