
using System;

namespace ConsoleApp2.OOPExercises
{
    class Inventory
    {
        // Properties
        public int ItemId { get; set; }
        public string ItemName { get; set; } = "";

        // Private field
        private int availableQuantity;

        // Read-only Property
        public int AvailableQuantity
        {
            get { return availableQuantity; }
        }

        // Constructor
        public Inventory(int itemId, string itemName, int quantity)
        {
            ItemId = itemId;
            ItemName = itemName;
            availableQuantity = quantity;
        }

        // Add Stock
        public void AddStock(int quantity)
        {
            if (quantity > 0)
            {
                availableQuantity += quantity;
                Console.WriteLine($"{quantity} items added successfully.");
            }
            else
            {
                Console.WriteLine("Invalid quantity! Enter a positive value.");
            }
        }

        // Remove Stock
        public void RemoveStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine("Invalid quantity! Enter a positive value.");
            }
            else if (quantity > availableQuantity)
            {
                Console.WriteLine("Insufficient stock!");
            }
            else
            {
                availableQuantity -= quantity;
                Console.WriteLine($"{quantity} items removed successfully.");
            }
        }

        // Display Stock
        public void DisplayStock()
        {
            Console.WriteLine("----------------------------");
            Console.WriteLine($"Item ID: {ItemId}");
            Console.WriteLine($"Item Name: {ItemName}");
            Console.WriteLine($"Available Quantity: {AvailableQuantity}");
            Console.WriteLine("----------------------------");
        }
    }
}
