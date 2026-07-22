interface ListSectionProps {
  title: string;
  items: string[];
}

export default function ListSection({
  title,
  items,
}: ListSectionProps) {
  return (
    <div className="mt-8 rounded-xl border bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">
        {title}
      </h2>

      <ul className="list-disc space-y-2 pl-6">
        {items.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}