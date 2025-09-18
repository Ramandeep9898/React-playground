type RunButtonProps = {
  onClick: () => void;
  disabled?: boolean;
};

export const RunButton = ({ onClick, disabled }: RunButtonProps) => {
  return (
    <button
      className="w-full p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium transition-colors"
      onClick={onClick}
      disabled={disabled}
    >
      Run ▶
    </button>
  );
};

export default RunButton;


