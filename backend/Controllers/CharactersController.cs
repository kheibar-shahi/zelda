using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZeldaApi.Contexts;
using ZeldaApi.Models;

namespace ZeldaApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CharactersController(ZeldaContext context) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<Character>>> GetAll() =>
        await context.Characters.OrderBy(c => c.Id).ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Character>> GetById(int id)
    {
        var character = await context.Characters.FindAsync(id);
        return character is null ? NotFound() : character;
    }

    [HttpPost]
    public async Task<ActionResult<Character>> Post(Character character)
    {
        if (string.IsNullOrWhiteSpace(character.Name))
            return BadRequest("Navn må fylles ut.");

        character.Id = 0;
        context.Characters.Add(character);
        await context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = character.Id }, character);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var character = await context.Characters.FindAsync(id);
        if (character is null) return NotFound();

        context.Characters.Remove(character);
        await context.SaveChangesAsync();
        return NoContent();
    }
}
