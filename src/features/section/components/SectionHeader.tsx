import { useIsDeveloperMode } from '@/shared/context';

type SectionHeaderProps = {
    handleToggle: () => void;
    handleUpdate: () => void;
    handleDelete: () => void;
    isOpen: boolean;
    name: string;
    description: string;
};

export function SectionHeader({ handleToggle, isOpen, name, description, handleUpdate, handleDelete }: SectionHeaderProps) {
    const { isDeveloperMode } = useIsDeveloperMode();

    return (
        <article className="flex h-15 items-center gap-2">
            <button
                onClick={handleToggle}
                className={`bg-tertiary-bg m-auto flex h-full min-w-0 flex-1 items-center transition md:bg-transparent ${isOpen ? 'rounded-b-none' : 'rounded'}`}
            >
                <div className="bg-tertiary-bg m-auto flex h-full w-56 items-center justify-center">
                    <h2 title={name} className="text-tertiary-text w-full shrink-0 truncate px-5 py-3 text-center font-semibold">
                        {name}
                    </h2>
                </div>

                <p className="text-secondary-text hidden flex-1 truncate pl-6 text-left text-sm md:block" title={description}>
                    {description}
                </p>
            </button>

            {isDeveloperMode && (
                <div className="flex gap-2 pr-5">
                    <button
                        onClick={handleUpdate}
                        className="rounded border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/20"
                    >
                        Update
                    </button>

                    <button
                        onClick={handleDelete}
                        className="rounded border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/20"
                    >
                        Delete
                    </button>
                </div>
            )}
        </article>
    );
}
