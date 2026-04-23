import styles from './Breadcrumbs.module.scss';
import { useBreadcrumbs } from './BreadcrumbsContext';
import { type FC, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { BreadcrumbsProps, BreadcrumbItem } from '../types/types';
import { MultiContainer, Typography } from '@/ui';
import { BreadCrumbsLocale } from '@/utils/constants/constants';
import { resolveDynamicSegment } from '@/utils/helpers/resolveBreadcrumb';
import { IconSeparatorCrumb } from '@/assets/icons';

export const Breadcrumbs: FC<BreadcrumbsProps> = ({
  items,
  className,
  rootLabel,
}) => {
  const location = useLocation();
  const { t } = useTranslation();

  const { items: ctxItems } = useBreadcrumbs();

  const isNewsOpen = location.pathname.startsWith('/news/');
  const activeColor = isNewsOpen ? 'crumbGrey' : 'white';
  const inactiveColor = isNewsOpen ? 'grey1' : 'white70';

  const computedItems: BreadcrumbItem[] = useMemo(() => {
    if (ctxItems && ctxItems.length > 0) return ctxItems;
    if (items && items.length > 0) return items;

    const segments = location.pathname.split('/').filter(Boolean);
    const homeLabel = rootLabel ?? t('breadcrumbs.home');

    const result: BreadcrumbItem[] = [{ label: homeLabel, to: '/' }];

    segments.forEach((segment, index) => {
      const path = '/' + segments.slice(0, index + 1).join('/');

      let label = '';

      if (BreadCrumbsLocale[segment]) {
        label = t(BreadCrumbsLocale[segment]);
      } else if (/^\d+$/.test(segment)) {
        label = segment;
      } else {
        const resolved = resolveDynamicSegment(segment);

        if (resolved) {
          label = resolved;
        } else {
          label = decodeURIComponent(segment)
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (l) => l.toUpperCase());
        }
      }

      result.push({
        label,
        to: index === segments.length - 1 ? undefined : path,
      });
    });

    return result;
  }, [ctxItems, items, location.pathname, rootLabel, t]);

  if (location.pathname === '/') return null;

  const rootClassName = className
    ? `${styles.breadcrumbs} ${className}`
    : styles.breadcrumbs;

  return (
    <MultiContainer>
      <nav className={rootClassName}>
        <ol className={styles.list}>
          {computedItems.map((item, index) => {
            const isLast = index === computedItems.length - 1;

            return (
              <li key={`${item.label}-${index}`} className={styles.item}>
                {!isLast && item.to ? (
                  <Link to={item.to} className={styles.link}>
                    <Typography
                      variant='bodySmallText'
                      weight='400'
                      color={inactiveColor}
                    >
                      {item.label}
                    </Typography>
                  </Link>
                ) : (
                  <Typography
                    variant='bodySmallText'
                    weight='400'
                    color={activeColor}
                  >
                    {item.label}
                  </Typography>
                )}

                {!isLast && (
                  <span
                    className={styles.separator}
                    style={{ color: inactiveColor }}
                  >
                    <IconSeparatorCrumb />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </MultiContainer>
  );
};
