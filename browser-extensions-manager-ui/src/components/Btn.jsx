const Btn = ({ children, variant, filter, handleClick }) => {
  const baseStyles =
    "bg-neutral-0 dark:bg-neutral-700/60 dark:text-neutral-0 rounded-full px-4 py-1 ring-neutral-300 dark:ring-neutral-700 ring-1 focus:ring-red-400 focus:dark:ring-red-500 focus:ring-2 outline-0"
  const variantStyles = {
    del: "hover:bg-red-700 dark:hover:bg-red-400 font-medium text-sm hover:text-neutral-0",
    default: "hover:opacity-80 dark:bg-neutral-700/60",
  }

  return (
    <button
      className={`${baseStyles} ${
        variantStyles[variant] || variantStyles.default
      } ${
        filter &&
        filter === children.toLowerCase() &&
        "bg-red-500 dark:bg-red-500 text-neutral-0 dark:text-neutral-900"
      }`}
      onClick={handleClick}
    >
      {children}
    </button>
  )
}
export default Btn
