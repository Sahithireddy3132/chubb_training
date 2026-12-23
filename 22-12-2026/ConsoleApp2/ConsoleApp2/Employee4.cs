class Employee4
{
    public string Name { get; set; }

    public Employee4(string name)
    {
        Name = name;
        Console.WriteLine("Employee4 constructor" + Name);
    }
}