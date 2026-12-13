import type { ICharacter } from "../interfaces/ICharacter";

const characterControllerEndpoint = "http://localhost:5151/api/characters";

const postCharacter = async (newCharacter: ICharacter) => {
    try{
        const response = await fetch(
            characterControllerEndpoint,
            {
                method: "POST",
                body: JSON.stringify(newCharacter),
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("postCharacter gikk bra", response);
        // Gir beskjed til CharacterList om at listen må hentes på nytt
        window.dispatchEvent(new Event("characters-changed"));
    }catch(e){
        console.log("catch ved postCharacter", e);
    }
}

const getCharacters = async (): Promise<ICharacter[]> => {
    try{
        const response = await fetch(characterControllerEndpoint);
        if (!response.ok) return [];
        return await response.json();
    }catch(e){
        console.log("catch ved getCharacters", e);
        return [];
    }
}

const deleteCharacter = async (id: number) => {
    try{
        await fetch(`${characterControllerEndpoint}/${id}`, { method: "DELETE" });
        window.dispatchEvent(new Event("characters-changed"));
    }catch(e){
        console.log("catch ved deleteCharacter", e);
    }
}

export {
    postCharacter,
    getCharacters,
    deleteCharacter
}