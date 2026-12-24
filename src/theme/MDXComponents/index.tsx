import {useEffect, useRef, useState, type ComponentPropsWithoutRef} from 'react';
import MDXComponents from '@theme-original/MDXComponents';

/** A table wider than the page scrolls inside itself. A keyboard has to reach it to do that, and only then. */
function Table(props: ComponentPropsWithoutRef<'table'>) {
  const ref = useRef<HTMLTableElement>(null);
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    const table = ref.current;
    if (!table) return;
    const observer = new ResizeObserver(() => setIsWide(table.scrollWidth > table.clientWidth));
    observer.observe(table);
    return () => observer.disconnect();
  }, []);

  return <table {...props} ref={ref} {...(isWide ? {tabIndex: 0} : {})} />;
}

/** The empty corner above a column of names is no heading. */
function HeaderCell(props: ComponentPropsWithoutRef<'th'>) {
  return props.children ? <th {...props} /> : <td {...props} />;
}

export default {...MDXComponents, table: Table, th: HeaderCell};
