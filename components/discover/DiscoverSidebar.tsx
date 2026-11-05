import {
  GATHERING_COUNTRIES,
  GATHERING_TYPES,
  type GatheringCountryId,
  type GatheringTypeId,
} from "@/lib/gatherings";

type DiscoverSidebarProps = {
  country: GatheringCountryId;
  onCountryChange: (value: GatheringCountryId) => void;
  selectedTypes: GatheringTypeId[];
  onToggleType: (id: GatheringTypeId) => void;
  counts: Record<GatheringTypeId, number>;
};

export default function DiscoverSidebar({
  country,
  onCountryChange,
  selectedTypes,
  onToggleType,
  counts,
}: DiscoverSidebarProps) {
  return (
    <div className="pb-10">
      <section>
        <h2 className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#89443d]">
          Country
        </h2>
        <div className="country-toggle" role="group" aria-label="Country">
          {GATHERING_COUNTRIES.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={country === option.id}
              onClick={() => onCountryChange(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-11">
        <h2 className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#89443d]">
          Type
        </h2>
        <div className="mt-3.5 flex flex-col gap-2.5">
          {GATHERING_TYPES.map((type) => {
            const checked = selectedTypes.includes(type.id);
            return (
              <label
                key={type.id}
                className="flex cursor-pointer items-center justify-between gap-3 text-[0.92rem] leading-none text-[#1a1814]"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
                      checked
                        ? "border-[#1a1814] bg-[#1a1814] text-white"
                        : "border-[#cfc8be] bg-transparent"
                    }`}
                  >
                    {checked ? (
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden>
                        <path
                          d="M2.1 6.2 4.6 8.7 9.9 3.3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </span>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => onToggleType(type.id)}
                  />
                  {type.label}
                </span>
                <span className="text-[0.75rem] tabular-nums text-[#b0aaa2]">
                  {counts[type.id]}
                </span>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
