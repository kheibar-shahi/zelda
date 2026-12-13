using System.ComponentModel.DataAnnotations;

namespace ZeldaApi.Models;

public class Character
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;
}
