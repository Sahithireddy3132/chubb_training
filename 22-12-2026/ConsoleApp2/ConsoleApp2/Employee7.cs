class Employee7 //Breaking SRP Principle
{
    public void calculateSalary()
    {
        Console.WriteLine("Calculating salary for Employee");
    }

    public void SaveToDatabase()
    {
        Console.WriteLine("Saving Employee data to database");
    }

    public void SendMail()
    {
        Console.WriteLine("Sending email to Employee");
    }
}