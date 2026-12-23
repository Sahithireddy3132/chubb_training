class Employee1
{
    public int Id;
    public string Name;
    public string Department;
    public decimal Salary;


    public Employee1()
    {


    }
    public Employee1(int id, string name,
        string department, decimal salary)
    {
        Id = id;
        Name = name;
        Department = department;
        Salary = salary;

        Console.WriteLine("Constructor executed");
    }

    public void DisplayDetails()
    {
        Console.WriteLine($"ID: {Id}");
        Console.WriteLine($"Name: {Name}");
        Console.WriteLine($"Department: {Department}");
        Console.WriteLine($"Salary: {Salary}");
    }
}