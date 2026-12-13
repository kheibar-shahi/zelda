import {useRef} from 'react'
import type { ICharacter } from '../interfaces/ICharacter';
import { postCharacter } from '../services/characterService';

const CharacterForm = () => {

    const nameInput = useRef<HTMLInputElement | null>(null);

    const saveCharacter = () => {
        if (nameInput.current && nameInput.current.value.trim() != ""){
            const newCharacter : ICharacter = {
                name: nameInput.current.value
            }

            postCharacter(newCharacter);
            
        }
    }


    return (
    <section>
        <h2>Lagre ny zelda-karakter</h2>
        <label htmlFor="">Navn</label>
        <input ref={nameInput} type="text" />
        <button onClick={saveCharacter}>Lagre karakter</button>
    </section>
    )
}
export default CharacterForm;