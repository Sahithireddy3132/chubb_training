/*
using System;

namespace ConsoleApp2.OOPExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Patient 1 - Default Constructor
            Patient p1 = new Patient();

            p1.PatientId = 101;
            p1.Name = "Rahul";
            p1.Age = 25;
            p1.NumberOfDays = 5;
            p1.ChargePerDay = 2000;

            p1.DisplayDetails();


            // Patient 2 - Parameterized Constructor
            Patient p2 = new Patient(102, "Priya", 30, 3, 2500);

            p2.DisplayDetails();


            // Patient 3 - Parameterized Constructor
            Patient p3 = new Patient(103, "Arjun", 45, 7, 3000);

            p3.DisplayDetails();


            // Age Validation Demonstration
            Console.WriteLine("\nTesting Age Validation:");

            p1.Age = 150;
            Console.WriteLine($"Patient Age: {p1.Age}");
        }
    }
}*/



/*using System;

namespace ConsoleApp2.OOPExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Create Inventory Object
            Inventory item = new Inventory(101, "Laptop", 50);

            // Display Initial Stock
            item.DisplayStock();

            // Add Stock
            item.AddStock(20);
            item.DisplayStock();

            // Remove Stock
            item.RemoveStock(10);
            item.DisplayStock();

            // Invalid Operations
            Console.WriteLine("\nTesting Invalid Operations:");

            item.AddStock(-5);
            item.RemoveStock(0);
            item.RemoveStock(100);

            // Final Stock
            item.DisplayStock();
        }
    }
}*/



/*using System;

namespace ConsoleApp2.OOPExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Creating Vehicle Objects
            Vehicle car = new Car("TS09AB1234", "Hyundai", "i20", 4);

            Vehicle bike = new Bike("TS10CD5678", "Honda", "Shine", 125);

            Vehicle bus = new Bus("TS11EF9012", "Volvo", "9400", 50);

            // Creating Vehicle Array
            Vehicle[] vehicles = { car, bike, bus };

            // Display Details and Start Vehicles
            foreach (Vehicle v in vehicles)
            {
                Console.WriteLine("----------------------------");

                v.DisplayDetails();

                v.Start();
            }
        }
    }
}*/



/*using System;

namespace ConsoleApp2.OOPExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            // Creating Shape Objects
            Shape rectangle = new Rectangle(10, 5);

            Shape circle = new Circle(7);

            Shape square = new Square(4);

            // Creating Shape Array
            Shape[] shapes = { rectangle, circle, square };

            // Display Area and Perimeter
            foreach (Shape s in shapes)
            {
                Console.WriteLine("----------------------------");

                Console.WriteLine($"Area: {s.CalculateArea():F2}");

                Console.WriteLine($"Perimeter: {s.CalculatePerimeter():F2}");
            }

            // Shape shape = new Shape(); -- error
        }
    }
}
*/


/*using System;

namespace ConsoleApp2.OOPExercises
{
    class Program
    {
        public static void Main(string[] args)
        {
            FileManager manager = new FileManager();

            // Creating Storage Objects
            IFileStorage local = new LocalFileStorage();

            IFileStorage azure = new AzureFileStorage();

            IFileStorage aws = new AwsFileStorage();


            // Upload Single File
            Console.WriteLine("Single File Upload:");

            manager.Upload(local, "Resume.pdf");


            // Upload Multiple Files
            Console.WriteLine("\nMultiple File Upload:");

            string[] files = { "Photo.jpg", "Document.pdf", "Report.docx" };

            manager.Upload(azure, files);


            // Upload Files to AWS
            Console.WriteLine("\nAWS Storage:");

            manager.Upload(aws, "Backup.zip");


            // Delete File
            Console.WriteLine("\nDelete File:");

            local.Delete("Resume.pdf");
        }
    }
}
*/