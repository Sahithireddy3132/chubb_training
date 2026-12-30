using Microsoft.EntityFrameworkCore;
using WebApplication3.Models;

public class WebApplication3Context(DbContextOptions<WebApplication3Context> options) : DbContext(options)
{
    public DbSet<WebApplication3.Models.Student> Student { get; set; } = default!;

    public DbSet<Course> Courses { get; set; }
}
