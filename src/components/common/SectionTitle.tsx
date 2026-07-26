type SectionTitleProps = {
  title: string;
  subtitle: string;
};

function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="text-center mb-20">

      <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">
        {title}
      </h2>

      <p className="text-gray-400 mt-5 text-lg md:text-xl max-w-3xl mx-auto">
        {subtitle}
      </p>

    </div>
  );
}

export default SectionTitle;