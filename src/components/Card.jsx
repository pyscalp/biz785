/**
 * @param {object} props
 * @param {string} [props.className] - Additional CSS classes for the card.
 * @param {React.ReactNode} props.children - The content of the card.
 */
function Card({ className = '', children }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;