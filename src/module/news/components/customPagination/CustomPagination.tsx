import styles from './CustomPagination.module.scss';

type Props = {
  activePage: number;
  itemsPerPage: number;
  totalItemsCount: number;
  onChange: (page: number) => void;
};

export const CustomPagination = ({
  activePage,
  itemsPerPage,
  totalItemsCount,
  onChange,
}: Props) => {
  const totalPages = Math.ceil(totalItemsCount / itemsPerPage);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={styles.pagination}>
      <button
        className={styles.arrow}
        disabled={activePage === 1}
        onClick={() => onChange(activePage - 1)}
      >
        ‹
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={`${styles.page} ${
            page === activePage ? styles.active : ''
          }`}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        className={styles.arrow}
        disabled={activePage === totalPages}
        onClick={() => onChange(activePage + 1)}
      >
        ›
      </button>
    </div>
  );
};
