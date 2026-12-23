using System;

namespace ConsoleApp2
{
    class Employee
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public double Salary { get; set; }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {Id}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Salary: {Salary}");
        }
    }
}