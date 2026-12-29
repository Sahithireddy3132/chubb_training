using Microsoft.EntityFrameworkCore;

public class EntityDemoContext(DbContextOptions<EntityDemoContext> options) : DbContext(options)
{
    public DbSet<EntityDemo.Models.Students> Students { get; set; } = default!;
}
