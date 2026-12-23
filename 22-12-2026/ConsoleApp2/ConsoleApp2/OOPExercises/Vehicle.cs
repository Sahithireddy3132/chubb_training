
using System;

namespace ConsoleApp2.OOPExercises
{
    class Vehicle
    {
        public string VehicleNumber { get; set; }
        public string Brand { get; set; }
        public string Model { get; set; }

        // Parent Constructor
        public Vehicle(string vehicleNumber, string brand, string model)
        {
            VehicleNumber = vehicleNumber;
            Brand = brand;
            Model = model;
        }

        // Virtual Method
        public virtual void Start()
        {
            Console.WriteLine("Vehicle engine started");
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Vehicle Number: {VehicleNumber}");
            Console.WriteLine($"Brand: {Brand}");
            Console.WriteLine($"Model: {Model}");
        }
    }
}
