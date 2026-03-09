type DeleteSectionFormProps = {
    onCancel: () => void;
    onConfirm: () => void;
    sectionName?: string;
};

export function DeleteSectionForm({ onCancel, onConfirm, sectionName }: DeleteSectionFormProps) {
    return (
        <div className="flex w-96 flex-col gap-4 rounded-lg bg-[#0f1117] p-6 text-white">
            <h3 className="text-lg font-semibold">Delete Section</h3>

            <p className="text-sm text-gray-400">
                Are you sure you want to delete
                {sectionName ? <span className="font-semibold text-white"> {sectionName}</span> : ' this section'}? This action
                cannot be undone.
            </p>

            <div className="flex justify-end gap-3 pt-4">
                <button onClick={onCancel} className="rounded-md bg-gray-700 px-4 py-2 text-sm transition hover:bg-gray-600">
                    Cancel
                </button>

                <button
                    onClick={onConfirm}
                    className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}
