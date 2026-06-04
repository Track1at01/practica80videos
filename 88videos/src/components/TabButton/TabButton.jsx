import './TabButton.css';

export default function TabButton({ children, onClick }) {

  return (
    <li className="tab-button-item">
      <button className="tab-button" onClick={onClick}>{children}</button>
    </li>
  );
}