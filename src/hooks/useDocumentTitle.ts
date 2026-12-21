import { useEffect } from 'react';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} – Nice Gadgets` : 'Nice Gadgets';
  }, [title]);
}
