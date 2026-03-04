export function Header() {
    return (
        <header className="mb-4 flex flex-col justify-between gap-3 space-y-3 md:mb-5 md:flex-row md:items-center md:gap-0">
            <h1 className="mb-0 text-center text-3xl font-bold tracking-wide uppercase md:text-4xl">
                Auth API REST Documentation
            </h1>
            <h2
                className="text-md cursor-pointer text-center font-semibold break-all text-gray-300 underline md:text-xl"
                onClick={async () => await navigator.clipboard.writeText(window.location.href)}
                title="Copy URL"
            >
                {window.location.href}
            </h2>
        </header>
    );
}
