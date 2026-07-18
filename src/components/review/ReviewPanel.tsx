import { useGroupedLineItems } from "@/store/selectors";
import { strings } from "@/i18n";
import { ReviewGroup } from "./ReviewGroup";
import { BottomPanel } from "./BottomPanel";

export const ReviewPanel = () => {
  const groups = useGroupedLineItems();
  const isEmpty = groups.length === 0;

  return (
    <aside className="rounded-card bg-panel p-5 lg:sticky lg:top-6 xl:static">
      <div className="md:grid md:grid-cols-2 md:gap-8 lg:block xl:grid xl:grid-cols-[minmax(0,552fr)_minmax(0,486fr)] xl:gap-[52px]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            {strings.review.eyebrow}
          </span>
          <h2 className="mt-1 text-xl font-bold text-ink">
            {strings.review.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {strings.review.subtitle}
          </p>

          <div className="mt-4 space-y-5">
            {isEmpty ? (
              <p className="rounded-chip bg-surface px-4 py-8 text-center text-sm text-ink-muted">
                {strings.review.empty}
              </p>
            ) : (
              groups.map((group) => (
                <ReviewGroup key={group.category} group={group} />
              ))
            )}
          </div>
        </div>

        <div className="md:border-l md:border-line md:pl-8 lg:border-l-0 lg:pl-0 xl:border-l-0 xl:pl-0">
          <BottomPanel />
        </div>
      </div>
    </aside>
  );
};
