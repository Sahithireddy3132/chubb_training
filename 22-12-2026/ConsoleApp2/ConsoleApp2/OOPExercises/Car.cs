
using System;

namespace ConsoleApp2.OOPExercises
{
    class Car : Vehicle
    {
        public int NumberOfDoors { get; set; }

        public Car(string vehicleNumber, string brand,
            string model, int numberOfDoors)
            : base(vehicleNumber, brand, model)
        {
            NumberOfDoors = numberOfDoors;
        }

        public override void Start()
        {
            Console.WriteLine("Car engine started");
        }
    }
}
