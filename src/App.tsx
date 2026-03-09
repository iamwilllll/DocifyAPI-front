import { useLoading } from './context';
import { useGetSections } from './hooks';
import { Header, Footer, SectionContainer } from './layout';

export default function App() {
    const { isLoading } = useLoading();
    useGetSections();

    return (
        <>
            <div className={`bg-modal fixed z-100 size-full items-center justify-center ${isLoading ? 'flex' : 'hidden'}`}>
                <div className="loader"></div>
            </div>

            <section className="flex h-full flex-col px-10 py-10 text-white">
                <Header />
                <SectionContainer className="flex-1" />
                <Footer />
            </section>
        </>
    );
}
