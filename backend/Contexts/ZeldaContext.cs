using Microsoft.EntityFrameworkCore;
using ZeldaApi.Models;

namespace ZeldaApi.Contexts;

public class ZeldaContext(DbContextOptions<ZeldaContext> options) : DbContext(options)
{
    public DbSet<Character> Characters => Set<Character>();
}
