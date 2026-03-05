import { useState, useMemo } from 'react';
import type { ApiEndpointItemProps } from '../types';
import { chunkArray } from '../helpers';
import { ApiEndpointItem } from './ApiEndpointItem';

type SectionElementProps = {
    id: string;
    name: string;
    description: string;
    endpoints: ApiEndpointItemProps[];
    itemsPerTab?: number;
};

export default function SectionItem({ id, name, description, endpoints, itemsPerTab = 5 }: SectionElementProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);

    const groupedItems = useMemo(() => chunkArray(endpoints, itemsPerTab), [endpoints, itemsPerTab]);
    const safeActiveTab = activeTab < groupedItems.length ? activeTab : 0;
    const currentItems = groupedItems[safeActiveTab] ?? [];

    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleTabChange = (index: number) => setActiveTab(index);

    return (
        <section id={id} className="my-2 w-full rounded-xl border">
            <button
                type="button"
                onClick={handleToggle}
                className={`flex w-full cursor-pointer items-center rounded-xl bg-current/20 text-left transition-colors hover:bg-current/30 ${isOpen ? 'rounded-b-none' : ''}`}
            >
                <h2
                    title={name}
                    className="m-1 w-full truncate rounded-xl bg-white px-5 py-2 text-center font-semibold text-black md:w-55"
                >
                    {name}
                </h2>

                <p className="hidden w-full justify-center overflow-x-auto text-white md:flex md:justify-start md:pl-10">
                    {description}
                </p>
            </button>

            {isOpen && (
                <section className="border-t p-5 text-black">
                    {groupedItems.length > 1 && (
                        <nav>
                            <ul className="mb-4 flex flex-wrap items-center justify-end gap-2">
                                {groupedItems.map((_, index) => (
                                    <li key={`tab-${id}-${index}`}>
                                        <button
                                            type="button"
                                            onClick={() => handleTabChange(index)}
                                            className={`cursor-pointer rounded-lg border px-4 py-2 transition-all duration-200 hover:scale-105 ${
                                                safeActiveTab === index
                                                    ? 'bg-white text-black'
                                                    : 'border-gray-600 text-gray-400 hover:text-white'
                                            }`}
                                        >
                                            {`Tab ${index + 1}`}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    <section className="space-y-4">
                        {currentItems.map((endpoint) => (
                            <article key={endpoint.type + endpoint.description}>
                                <ApiEndpointItem {...endpoint} />
                            </article>
                        ))}
                    </section>
                </section>
            )}
        </section>
    );
}
