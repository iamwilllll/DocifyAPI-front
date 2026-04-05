import { Button } from '@mui/material';

type SubmitButtonProps = {
    label: string;
};

export function SubmitButton({ label }: SubmitButtonProps) {
    return (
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
            {label}
        </Button>
    );
}
