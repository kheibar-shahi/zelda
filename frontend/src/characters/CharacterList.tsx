import { useEffect, useState } from 'react'
import type { ICharacter } from '../interfaces/ICharacter';
import { deleteCharacter, getCharacters } from '../services/characterService';

const CharacterList = () => {
    const [characters, setCharacters] = useState<ICharacter[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            setCharacters(await getCharacters());
            setLoading(false);
        };
        load();
        window.addEventListener("characters-changed", load);
        return () => window.removeEventListener("characters-changed", load);
    }, []);

    if (loading) return <p className="status">Henter karakterer…</p>;

    return (
        <section className="character-list">
            <h2>Lagrede karakterer ({characters.length})</h2>
            {characters.length === 0 ? (
                <p className="status">Ingen karakterer ennå. Start API-et og legg til en over.</p>
            ) : (
                <ul>
                    {characters.map(character => (
                        <li key={character.id}>
                            <span className="character-id">#{character.id}</span>
                            <span className="character-name">{character.name}</span>
                            <button
                                className="delete"
                                aria-label={`Slett ${character.name}`}
                                onClick={() => character.id && deleteCharacter(character.id)}
                            >
                                Slett
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default CharacterList;
