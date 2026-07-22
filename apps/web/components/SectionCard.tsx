interface SectionCardProps {
  title: string;
  children: React.ReactNode;
}

export default function SectionCard({
  title,
  children,
}: SectionCardProps) {
  return (
    <div className="mt-8 rounded-xl border bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">
        {title}
      </h2>

      {children}
    </div>
  );
}