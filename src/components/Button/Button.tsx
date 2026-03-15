import '@/components/Button/Button.css';

interface ButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
  children: React.ReactNode;
  loadingLabel?: React.ReactNode;
}

const Button = ({ onClick, disabled, loading, children, loadingLabel }: ButtonProps) => {
  return (
    <button className="button" type="button" onClick={onClick} disabled={disabled}>
      <span>{loading ? loadingLabel ?? 'Loading...' : children}</span>
    </button>
  );
};

export default Button;