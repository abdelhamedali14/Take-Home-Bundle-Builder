import type { FC } from 'react';
import type { LineItemGroup } from '@/store/selectors';
import { ReviewItemRow } from './ReviewItemRow';

interface ReviewGroupProps {
  group: LineItemGroup;
}

/** A category subheading (Cameras / Sensors / Accessories / Plan) + its rows. */
export const ReviewGroup: FC<ReviewGroupProps> = ({ group }) => (
  <div>
    <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
      {group.label}
    </h3>
    <ul className="divide-y divide-line">
      {group.items.map((item) => (
        <ReviewItemRow key={item.key} item={item} />
      ))}
    </ul>
  </div>
);
