
using System;

namespace ConsoleApp2.OOPExercises
{
    class Patient
    {
        // Properties
        public int PatientId { get; set; }
        public string Name { get; set; } = "";

        private int age;

        public int Age
        {
            get { return age; }
            set
            {
                if (value >= 0 && value <= 120)
                {
                    age = value;
                }
                else
                {
                    Console.WriteLine("Invalid Age! Age must be between 0 and 120.");
                }
            }
        }

        public int NumberOfDays { get; set; }
        public decimal ChargePerDay { get; set; }

        // Parameterless Constructor
        public Patient()
        {
            Console.WriteLine("Default Constructor Executed");
        }

        // Parameterized Constructor
        public Patient(int patientId, string name, int age,
            int numberOfDays, decimal chargePerDay)
        {
            PatientId = patientId;
            Name = name;
            Age = age;
            NumberOfDays = numberOfDays;
            ChargePerDay = chargePerDay;

            Console.WriteLine("Parameterized Constructor Executed");
        }

        // Calculate Hospital Bill
        public decimal CalculateBill()
        {
            return NumberOfDays * ChargePerDay;
        }

        // Display Patient Details
        public void DisplayDetails()
        {
            Console.WriteLine("----------------------------");
            Console.WriteLine($"Patient ID: {PatientId}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Age: {Age}");
            Console.WriteLine($"Number of Days: {NumberOfDays}");
            Console.WriteLine($"Charge Per Day: {ChargePerDay}");
            Console.WriteLine($"Total Bill: {CalculateBill()}");
            Console.WriteLine("----------------------------");
        }
    }
}
