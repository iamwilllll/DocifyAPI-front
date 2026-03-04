import { useGetSections } from './hooks/useGetSections';
import { Header, Footer, SectionContainer } from './layout';

export default function App() {
    useGetSections();

    return (
        <div className="flex h-full flex-col px-10 py-10 text-white">
            <Header />
            <SectionContainer className="flex-1" />
            <Footer />
        </div>
    );
}
