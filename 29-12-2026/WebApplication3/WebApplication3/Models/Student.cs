/*namespace WebApplication3.Models
{
    public class Student
    {
        public int ID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public int PhoneNumber { get; set; }
    }
}
*/

/*namespace WebApplication3.Models
{
    public class Student
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public int PhoneNumber { get; set; }

        public int CourseID { get; set; } // Foreign Key

        public Course? Course { get; set; } // Relationship with Course (Navigation Property)
    }
}*/


namespace WebApplication3.Models
{
    public class Student
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public int PhoneNumber { get; set; }

        public int CourseID { get; set; } // Foreign Key

        public virtual Course? Course { get; set; } // Relationship with Course (Navigation Property)
    }
}


