export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 shadow-md',
    success: 'bg-green-600 hover:bg-green-700 text-white shadow-green-200 shadow-md',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-red-200 shadow-md',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    ghost: 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
  };

  return (
    <button 
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-bold transition active:scale-95 flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

