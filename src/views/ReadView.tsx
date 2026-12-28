import { useParams, Link } from 'react-router-dom';
import { useUpanishad } from '../viewmodels/useUpanishads';

export default function ReadView() {
  const { id } = useParams();
  const item = useUpanishad(id || '');
  if (!item) return <p>Loading...</p>;
  return (
    <div>
      <Link to="/">← Back</Link>
      <h1>{item.name} ({item.sanskrit})</h1>
      <p>{item.description}</p>
      <article>{item.content}</article>
    </div>
  );
}