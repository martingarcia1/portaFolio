const Section = ({ id, title, description, className = '', children }) => (
    <section id={id} className={`py-15 lg:py-21 ${className}`}>
        <div className="wrap">
            <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{title}</h2>
            {description && <p className="mt-3 max-w-[60ch] text-lg text-soft">{description}</p>}
            {children}
        </div>
    </section>
);

export default Section;
