"use client";

interface Activity {
  title: string;
  time: string;
}

interface Props {
  items: Activity[];
}

export default function ActivityTimeline({ items }: Props) {
  if (!items.length) return null;

  return (
    <div className="rounded-2xl border bg-card p-6">

      <h2 className="mb-6 text-lg font-semibold">
        Recent Timeline
      </h2>

      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={index} className="flex gap-4">

            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-cyan-600" />
              {index !== items.length - 1 && (
                <div className="h-12 w-px bg-border" />
              )}
            </div>

            <div>
              <h3 className="font-medium">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground">
                {item.time}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}