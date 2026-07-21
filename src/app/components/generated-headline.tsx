import { useEffect, useState } from 'react';

const headline = 'marques mémorables.';

export default function GeneratedHeadline() {
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(headline);
      return;
    }

    let timer: number;
    let cancelled = false;

    const animate = (length: number, deleting = false) => {
      if (cancelled) return;

      setVisibleText(headline.slice(0, length));

      if (!deleting && length < headline.length) {
        timer = window.setTimeout(() => animate(length + 1), 72);
      } else if (!deleting) {
        timer = window.setTimeout(() => animate(length - 1, true), 1500);
      } else if (length > 0) {
        timer = window.setTimeout(() => animate(length - 1, true), 38);
      } else {
        timer = window.setTimeout(() => animate(1), 500);
      }
    };

    timer = window.setTimeout(() => animate(1), 550);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span className="generated-title-box" aria-label={headline}>
      <em className="generated-title-reserve" aria-hidden="true">{headline}</em>
      <em className="generated-title" aria-hidden="true">{visibleText}</em>
    </span>
  );
}
