//class Program
//{
//    static void Main(string[] args)
//    {
//        Employee1 emp1 = new Employee1(101, "Alice", "IT", 50000);
//        emp1.DisplayDetails();

//        Employee1 emp2 = new Employee1(102, "Bob", "HR", 45000);
//        emp2.DisplayDetails();
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Employee2 emp1 = new Employee2();
//        emp1.Salary = 50000;
//        Console.WriteLine(emp1.Salary);

//        emp1.Salary = -20000;
//        Console.WriteLine(emp1.Salary);
//    }
//}


//class Program
//{
//    public static void Main(string[] args)
//    {
//        Library library = new Library();

//        Console.WriteLine(library.AvailableBooks);

//        library.AddBooks(10);

//        Console.WriteLine(library.AvailableBooks);

//        library.BorrowBooks(20);

//        Console.WriteLine(library.AvailableBooks);

//        library.BorrowBooks(100);

//        Console.WriteLine(library.AvailableBooks);
//    }
//}


//using ConsoleApp2;
//using System;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Developer dev = new Developer();

//        dev.Id = 101;
//        dev.Name = "Rahul";
//        dev.Salary = 60000;
//        dev.ProgrammingLanguage = "C#";

//        dev.DisplayDetails();
//        dev.WriteCode();

//        Console.WriteLine();

//        Manager mgr = new Manager();

//        mgr.Id = 102;
//        mgr.Name = "Priya";
//        mgr.Salary = 90000;
//        mgr.TeamSize = 10;

//        mgr.DisplayDetails();
//        mgr.ManageTeam();
//    }
//}


//public class Program
//{
//    public static void Main(string[] args)
//    {
//        Developer2 dev = new Developer2("Rahul");

//        Console.WriteLine(dev.Name);
//    }
//}


//class Program
//{
//    public static void Main(string[] args)
//    {
//        Calculator calc = new Calculator();

//        Console.WriteLine(calc.Add(10, 20)); // Compile time -- Static Polymorphism
//        Console.WriteLine(calc.Add(10, 20, 30));
//        Console.WriteLine(calc.Add(10.5, 20.5));
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Calculator calc = new Calculator();

//        // Add
//        Console.WriteLine(calc.Add(10, 20));
//        Console.WriteLine(calc.Add(10, 20, 30));
//        Console.WriteLine(calc.Add(10.5, 20.5));

//        // Subtract
//        Console.WriteLine(calc.Subtract(20, 10));
//        Console.WriteLine(calc.Subtract(20.5, 10.2));

//        // Multiply
//        Console.WriteLine(calc.Multiply(10, 20));
//        Console.WriteLine(calc.Multiply(2.5, 4.0));

//        //Divide
//        Console.WriteLine(calc.Divide(20, 10));
//        Console.WriteLine(calc.Divide(20.5, 10.2));
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Employee emp = new Employee();
//        emp.Id = 101;
//        emp.Name = "Alice";
//        emp.Salary = 50000;
//        emp.DisplayDetails();
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Employee5 emp1 = new Developer5();
//        Employee5 emp2 = new Manager5();
//        Employee5 emp3 = new Tester5();

//        emp1.Work();
//        emp2.Work();
//        emp3.Work();
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Report report1 = new PdfReport();
//        report1.Title = "Employee Report";
//        report1.DisplayTitle();
//        report1.Generate();

//        Report report2 = new ExcelReport();     
//        report2.Title = "Attendance Report";
//        report2.DisplayTitle();
//        report2.Generate();

//        Report report3 = new CsvReport();
//        report3.Title = "Inventory Report";
//        report3.DisplayTitle();
//        report3.Generate();
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        INotification notification;
//        notification = new EmailNotification();
//        notification.Send("Welcome to the application");

//        notification = new SmsNotification();
//        notification.Send("Welcome to the application");

//        notification = new WhatsAppNotification();
//        notification.Send("Welcome to the application");
//    }
//}

/*class Program
{
    public static void Main(string[] args)
    {
        Employee6 emp1 = new Employee6
        {
            Id = 101,
            Name = "Rahul"
        };
        Employee6 emp2 = new Employee6
        {
            Id = 101,
            Name = "Rahul"
        };
        Console.WriteLine(emp1==emp2); // Output: False

    }
}*/

/*class Program
{
    public static void Main(string[] args)
    {
        Employee6 emp1 = new Employee6(101, "Rahul");
        Employee6 emp2 = new Employee6(101, "Rahul");
        Console.WriteLine(emp1 == emp2); // Output: True
    }
}*/

/*class Program
{
    public static void Main(string[] args)
    {
        Car car = new Car();
        car.StartCar();
        car.StopCar();
    }
}*/

/*class Program
{
    public static void Main(string[] args)
    {
        ReportService service = new ReportService();
        service.GenerateReport(new PDFReport());
        service.GenerateReport(new ExelReport());
        // new addition
        service.GenerateReport(new CSVReport());
    }
}*/


/*using System.Collections;

class Program
{
    public static void Main(string[] args)
    {
        ArrayList items = new ArrayList();
        items.Add(100);
        items.Add(200);
        items.Add("Rahul");

        //unboxing
        int first = (int)items[0];
        int second = (int)items[1];

        // reference type casting
        string name = (string)items[2];

        Console.WriteLine(first+second);
        Console.WriteLine(name);
    }
}*/


/*using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        List<int> numbers = new List<int>()
        {
            10, 20, 30, 40, 50
        };

        // Add
        numbers.Add(60);

        // Add multiple values
        numbers.AddRange(new int[] { 70, 80 });

        // Insert at index 2
        numbers.Insert(2, 25);

        // Access an element
        Console.WriteLine(numbers[0]);

        // Update an element
        numbers[0] = 100;

        // Remove by value
        numbers.Remove(30);

        // Remove by index
        numbers.RemoveAt(1);

        // Check if a value exists
        Console.WriteLine(numbers.Contains(40));

        // Find index
        Console.WriteLine(numbers.IndexOf(40));

        // Count
        Console.WriteLine(numbers.Count);

        // Capacity
        Console.WriteLine(numbers.Capacity);

        // Sort
        numbers.Sort();

        // Reverse
        numbers.Reverse();

        // Display all values
        foreach (int number in numbers)
        {
            Console.WriteLine(number);
        }

        for (int i = 2; i < numbers.Count; i++)
        {

        }

        // Clear the list
        numbers.Clear();
    }
}
*/

/*using System;
using System.Collections.Generic;

class Program
    {
        public static void Main(string[] args)
        {
            Dictionary<int, string> employees = new Dictionary<int, string>();

            // 1. Add elements
            employees.Add(101, "Rahul");
            employees.Add(102, "Priya");
            employees.Add(103, "Arjun");
            employees.Add(104, "Sneha");

            // 2. Access by key
            Console.WriteLine(employees[102]);

            // 3. Update a value
            employees[102] = "Anjali";

            // 4. Remove an element
            employees.Remove(103);

            // 5. Check if a key exists
            Console.WriteLine(employees.ContainsKey(101));

            // 6. Check if a value exists
            Console.WriteLine(employees.ContainsValue("Rahul"));

            // 7. Add without throwing a duplicate key exception
            bool added = employees.TryAdd(101, "Kiran");
            Console.WriteLine("Added: " + added);

            // 8. Safely retrieve a value
            if (employees.TryGetValue(999, out string? name))
            {
                Console.WriteLine(name);
            }
            else
            {
                Console.WriteLine("Employee not found");
            }

            // 9. Display all keys
            foreach (int key in employees.Keys)
            {
                Console.WriteLine(key);
            }

            // 10. Display all values
            foreach (string value in employees.Values)
            {
                Console.WriteLine(value);
            }

            // 11. Display all key-value pairs
            foreach (var emp in employees)
            {
                Console.WriteLine($"{emp.Key} - {emp.Value}");
            }

            // 12. Count elements
            Console.WriteLine(employees.Count);

            // 13. Clear all elements
            employees.Clear();

            Console.WriteLine(employees.Count);
        }
    }*/