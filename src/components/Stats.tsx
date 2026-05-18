import { Icon } from "./Icon";

const stats = [
  { value: "13k", label: "Moves completed" },
  { value: "3.7k", label: "Customer reviews" },
  { value: "4.9", label: "Customer rating", star: true }
];

export function Stats() {
  return (
    <section className="bg-brand-navy py-14">
      <div className="container-x">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-extrabold text-brand-orange flex items-center justify-center gap-2">
                <span>&lt;{s.value}</span>
                {s.star && <Icon name="star" className="w-7 h-7 text-brand-orange" />}
              </div>
              <div className="mt-2 text-white">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
