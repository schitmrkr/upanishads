import { Link } from 'react-router-dom';
import { useUpanishadList } from '../viewmodels/useUpanishads';

export default function HomeView() {
  const list = useUpanishadList();
  return (
    <div>
      <h1>Upanishads</h1>
      <ul>
        {list.map(u => (
          <li key={u.id}>
            <Link to={`/read/${u.id}`}>{u.name} ({u.sanskrit})</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}