function SectionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="py-24 px-8">

      <div className="max-w-7xl mx-auto">

        {children}

      </div>

    </section>
  );
}

export default SectionWrapper;