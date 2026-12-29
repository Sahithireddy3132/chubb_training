using Microsoft.EntityFrameworkCore;

public class APIdemoContext(DbContextOptions<APIdemoContext> options) : DbContext(options)
{
    public DbSet<APIdemo.Models.Employee> Employee { get; set; } = default!;
}
