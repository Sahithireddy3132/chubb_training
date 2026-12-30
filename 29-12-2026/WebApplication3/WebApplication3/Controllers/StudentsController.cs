/*using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication3.Models;

[Route("api/[controller]")]
[ApiController]
public class StudentsController : ControllerBase
{
    private readonly WebApplication3Context _context;
    public StudentsController(WebApplication3Context context)
    {
        _context = context;
    }

    // GET: api/Student
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Student>>> GetStudent()
    {
        return await _context.Student.ToListAsync();
    }

    // GET: api/Student/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Student>> GetStudent(int id)
    {
        var student = await _context.Student.FindAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        return student;
    }

    // PUT: api/Student/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutStudent(int? id, Student student)
    {
        if (id != student.ID)
        {
            return BadRequest();
        }

        _context.Entry(student).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!StudentExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/Student
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Student>> PostStudent(Student student)
    {
        _context.Student.Add(student);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetStudent", new { id = student.ID }, student);
    }

    // DELETE: api/Student/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteStudent(int? id)
    {
        var student = await _context.Student.FindAsync(id);
        if (student == null)
        {
            return NotFound();
        }

        _context.Student.Remove(student);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool StudentExists(int? id)
    {
        return _context.Student.Any(e => e.ID == id);
    }
}
*/


using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication3.Models;

[Route("api/[controller]")]
[ApiController]
public class StudentsController : ControllerBase
{
    private readonly WebApplication3Context _context;
    public StudentsController(WebApplication3Context context)
    {
        _context = context;
    }

    // GET: api/Student
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Student>>> GetStudent()
    {
        return await _context.Student.ToListAsync();
    }

    // GET: api/Student/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Student>> GetStudent(int id)
    {
        var student = await _context.Student.FindAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        return student;
    }

    // PUT: api/Student/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutStudent(int? id, Student student)
    {
        if (id != student.Id)
        {
            return BadRequest();
        }

        _context.Entry(student).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!StudentExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/Student
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Student>> PostStudent(Student student)
    {
        _context.Student.Add(student);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetStudent", new { id = student.Id }, student);
    }

    // DELETE: api/Student/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteStudent(int? id)
    {
        var student = await _context.Student.FindAsync(id);
        if (student == null)
        {
            return NotFound();
        }

        _context.Student.Remove(student);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool StudentExists(int? id)
    {
        return _context.Student.Any(e => e.Id == id);
    }

    [HttpGet("eager/{id}")] // Fetching Product information from amazon, Orders, Customers
    public async Task<IActionResult> EagerLoading(int id)
    {
        var student = await _context.Student
            .Include(s => s.Course)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (student == null)
            return NotFound();

        return Ok(new
        {
            student.Id,
            student.FirstName,
            CourseName = student.Course?.Name
        });
    }

    [HttpGet("lazy/{id}")]
    public async Task<IActionResult> LazyLoading(int id)
    {
        var student = await _context.Student
            .FirstOrDefaultAsync(s => s.Id == id);

        if (student == null)
            return NotFound();

        return Ok(new
        {
            student.Id,
            student.FirstName,
            CourseName = student.Course?.Name
        });
    }

    [HttpGet("seed")]
    public async Task<IActionResult> SeedData()
    {
        var course = new Course
        {
            Name = "C#"
        };

        _context.Add(course);
        await _context.SaveChangesAsync();

        var student = new Student
        {
            FirstName = "Rahul",
            LastName = "Kumar",
            Address = "Hyderabad",
            PhoneNumber = 123453210,
            Course = course
        };

        _context.Student.Add(student);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            student.Id,
            student.FirstName,
            CourseId = course.ID,
            CourseName = course.Name
        });
    }
}