class Employee5
{
    public virtual void Work()
    {
        Console.WriteLine("Employee is working");
    }
}

class Developer5 : Employee5
{
    public override void Work()
    {
        Console.WriteLine("Developer is writing coding");
    }
}

class Manager5 : Employee5
{
    public override void Work()
    {
        Console.WriteLine("Manager is managing the team");
    }
}

class Tester5 : Employee5
{
    public override void Work()
    {
        Console.WriteLine("Tester is testing the application");
    }
}