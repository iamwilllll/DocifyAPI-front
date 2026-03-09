import { TextField, Button, IconButton, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import type { ApiEndpointItemProps } from '../../../types';
import { useEditEndpoint } from '../../../hooks/useEditEndpoint';

type EditEndpointFormProps = {
    changeModalVisibility: React.Dispatch<React.SetStateAction<boolean>>;
    endpoint: ApiEndpointItemProps;
    sectionId: string;
};

export function EditEndpointForm({ changeModalVisibility, endpoint, sectionId }: EditEndpointFormProps) {
    const { editEndpoint } = useEditEndpoint();

    const { control, handleSubmit, formState, reset } = useForm<ApiEndpointItemProps>({
        defaultValues: {
            ...endpoint,
            jsonSchema: endpoint.jsonSchema ? JSON.stringify(endpoint.jsonSchema, null, 2) : '',
        },
    });

    const closeModal = () => changeModalVisibility(false);

    const onSubmit = async (data: ApiEndpointItemProps) => {
        let parsedJson;

        if (data.jsonSchema) {
            parsedJson = JSON.parse(data.jsonSchema as string);
        }

        await editEndpoint(sectionId, endpoint._id, {
            ...data,
            jsonSchema: parsedJson,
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
                <h2 className="text-3xl font-semibold tracking-tight">Edit Endpoint</h2>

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
                    rules={{
                        required: 'Endpoint URL is required',
                        minLength: { value: 3, message: 'URL is too short' },
                    }}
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
                    render={({ field }) => <TextField {...field} label="Description" fullWidth multiline rows={4} />}
                />

                <Controller
                    name="jsonSchema"
                    control={control}
                    render={({ field }) => <TextField {...field} label="JSON Schema" fullWidth multiline rows={4} />}
                />
            </div>

            <div className="flex justify-end">
                <Button variant="contained" type="submit" size="large" className="px-8">
                    Save Changes
                </Button>
            </div>
        </form>
    );
}
