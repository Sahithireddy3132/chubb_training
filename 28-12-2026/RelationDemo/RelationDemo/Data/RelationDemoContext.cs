using Microsoft.EntityFrameworkCore;

public class RelationDemoContext(DbContextOptions<RelationDemoContext> options) : DbContext(options)
{
    public DbSet<RelationDemo.Models.Product> Product { get; set; } = default!;

    public DbSet<RelationDemo.Models.Order> Order { get; set; } 
}
