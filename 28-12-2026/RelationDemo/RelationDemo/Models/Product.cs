namespace RelationDemo.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public decimal Price { get; set; }
        public int Quantity { get; set; }

        public int OrderId { get; set; } // Foreign Key

        public Order? Order { get; set; } // Navigation Property
    }
}