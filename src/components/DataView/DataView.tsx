import "@/components/DataView/DataView.css";

interface DataViewProps<T> {
  items: T[] | null;
  loading: boolean;
  error: string | null;
  hasFetched: boolean;
  loadingMessage: string;
  emptyMessage: string;
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function DataView<T>({ items, loading, error, hasFetched, loadingMessage, emptyMessage, renderItem, keyExtractor }: DataViewProps<T>) {
  if (loading) {
    return <p role="status">{loadingMessage}</p>;
  }

  if (error) {
    return (
      <p className="error" role="alert">
        {error}
      </p>
    );
  }

  if (!hasFetched) {
    return null;
  }

  if (!items || items.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <ul className="ideas-list">
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

export default DataView;