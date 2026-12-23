/*
using System;
using System.Collections.Generic;

namespace ConsoleApp2.CollectionExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Creating a List of Students
            List<string> students = new List<string>()
            {
                "Rahul", "Priya", "Arjun", "Sneha", "Kiran"
            };

            // Display Initial List
            Console.WriteLine("Initial Student List:");

            foreach (string student in students)
            {
                Console.WriteLine(student);
            }

            // 1. Add Two New Students
            students.Add("Vikram");
            students.Add("Meera");

            // 2. Insert Student at Index 2
            students.Insert(2, "Asha");

            // 3. Remove Arjun
            students.Remove("Arjun");

            // 4. Replace Priya with Anjali
            int index = students.IndexOf("Priya");

            if (index != -1)
            {
                students[index] = "Anjali";
            }

            // 5. Check Whether Sneha Exists
            Console.WriteLine("\nChecking Sneha:");

            if (students.Contains("Sneha"))
            {
                Console.WriteLine("Sneha exists in the list.");
            }
            else
            {
                Console.WriteLine("Sneha does not exist.");
            }

            // 6. Sort Names Alphabetically
            students.Sort();

            // 7. Display Final Student List
            Console.WriteLine("\nFinal Student List:");

            foreach (string student in students)
            {
                Console.WriteLine(student);
            }

            // Display Total Count
            Console.WriteLine("\nTotal Students: " + students.Count);
        }
    }
}
*/


/*using System;
using System.Collections.Generic;

namespace ConsoleApp2.CollectionExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Creating Dictionary
            Dictionary<string, int> products =
                new Dictionary<string, int>()
                {
                    { "Laptop", 55000 },
                    { "Mouse", 800 },
                    { "Keyboard", 1500 },
                    { "Monitor", 12000 },
                    { "Headphones", 2500 }
                };

            // 1. Add Webcam
            products.Add("Webcam", 3000);

            // 2. Update Laptop Price
            products["Laptop"] = 52000;

            // 3. Remove Mouse
            products.Remove("Mouse");

            // 4. Display Monitor Price
            Console.WriteLine("Monitor Price: " + products["Monitor"]);

            // 5. Check Whether Printer Exists
            Console.WriteLine("\nChecking Printer:");

            if (products.ContainsKey("Printer"))
            {
                Console.WriteLine("Printer exists.");
            }
            else
            {
                Console.WriteLine("Printer does not exist.");
            }

            // 6. Attempt to Add Duplicate Keyboard using TryAdd()
            Console.WriteLine("\nTrying to Add Keyboard Again:");

            bool added = products.TryAdd("Keyboard", 2000);

            if (added)
            {
                Console.WriteLine("Keyboard added successfully.");
            }
            else
            {
                Console.WriteLine("Keyboard already exists.");
            }

            // 7. Retrieve Printer Price using TryGetValue()
            Console.WriteLine("\nRetrieving Printer Price:");

            if (products.TryGetValue("Printer", out int price))
            {
                Console.WriteLine("Printer Price: " + price);
            }
            else
            {
                Console.WriteLine("Printer not found.");
            }

            // 8. Display All Products and Prices
            Console.WriteLine("\nAll Products and Prices:");

            foreach (var product in products)
            {
                Console.WriteLine(product.Key + " : " + product.Value);
            }

            // 9. Display Total Number of Products
            Console.WriteLine("\nTotal Products: " + products.Count);
        }
    }
}
*/


/*using System;
using System.Collections.Generic;

namespace ConsoleApp2.CollectionExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Creating Dictionary with List
            Dictionary<string, List<string>> departments =
                new Dictionary<string, List<string>>()
                {
                    { "IT", new List<string>() { "Rahul", "Priya", "Arjun" } },

                    { "HR", new List<string>() { "Sneha", "Kiran" } },

                    { "Finance", new List<string>() { "Amit", "Neha" } }
                };

            // 1. Add a New Employee to IT
            departments["IT"].Add("Vikram");

            // 2. Remove Kiran from HR
            departments["HR"].Remove("Kiran");

            // 3. Create New Department Marketing
            departments.Add("Marketing",
                new List<string>() { "Ravi", "Pooja" });

            // 4. Display Only IT Employees
            Console.WriteLine("IT Employees:");

            foreach (var employee in departments["IT"])
            {
                Console.WriteLine(employee);
            }

            // 5. Display Each Department and Employee Count
            Console.WriteLine("\nDepartment Employee Count:");

            foreach (var department in departments)
            {
                Console.WriteLine(
                    department.Key + " : " + department.Value.Count);
            }

            // 6. Display All Departments and Employees
            Console.WriteLine("\nAll Departments and Employees:");

            foreach (var department in departments)
            {
                Console.WriteLine("\n" + department.Key);

                foreach (var employee in department.Value)
                {
                    Console.WriteLine(employee);
                }
            }
        }
    }
}
*/