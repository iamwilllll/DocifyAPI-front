import { useIsDeveloperMode } from '@/context';
type SectionHeaderProps = {
    handleToggle: () => void;
    handleEdit: () => void;
    handleDelete: () => void;
    isOpen: boolean;
    name: string;
    description: string;
};

export function SectionHeader({ handleToggle, isOpen, name, description, handleEdit, handleDelete }: SectionHeaderProps) {
    const { isDeveloperMode } = useIsDeveloperMode();
    return (
        <article className="flex h-15 items-center gap-2">
            <button
                onClick={handleToggle}
                className={`m-auto flex h-full min-w-0 flex-1 items-center transition ${isOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
            >
                <div className="m-auto flex h-full w-56 items-center justify-center rounded-tl-lg bg-gray-300">
                    <h2 title={name} className="w-full shrink-0 truncate px-5 py-3 text-center font-semibold text-black">
                        {name}
                    </h2>
                </div>

                <p className="hidden flex-1 truncate pl-6 text-left text-sm text-gray-400 md:block">{description}</p>
            </button>

            {}

            {isDeveloperMode && (
                <div className="flex gap-2 pr-5">
                    <button
                        onClick={handleEdit}
                        className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-400 transition hover:bg-blue-500/20"
                    >
                        Edit
                    </button>

                    <button
                        onClick={handleDelete}
                        className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-sm text-red-400 transition hover:bg-red-500/20"
                    >
                        Delete
                    </button>
                </div>
            )}
        </article>
    );
}
