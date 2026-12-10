import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Syncs a page's active tab with the ?tab= URL parameter, so browser back,
 * page refresh, and shared links preserve the selected tab.
 * (Same approach as ExamPage's ?view= sub-view history from v1.5.145.)
 *
 * The default tab keeps a clean URL (no ?tab= param); switching to any
 * other tab pushes a history entry, so Back steps back through tabs
 * instead of leaving the page.
 */
export default function useTabSearchParam(defaultTab, validTabs) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const activeTab = validTabs.includes(urlTab) ? urlTab : defaultTab;

  const setActiveTab = useCallback(
    (tab) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (tab === defaultTab) next.delete('tab');
        else next.set('tab', tab);
        return next;
      });
    },
    [defaultTab, setSearchParams]
  );

  return [activeTab, setActiveTab];
}
