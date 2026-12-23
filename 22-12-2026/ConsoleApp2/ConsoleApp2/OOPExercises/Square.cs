
namespace ConsoleApp2.OOPExercises
{
    class Square : Shape
    {
        public double Side { get; set; }

        // Constructor
        public Square(double side)
        {
            Side = side;
        }

        // Implement Abstract Methods
        public override double CalculateArea()
        {
            return Side * Side;
        }

        public override double CalculatePerimeter()
        {
            return 4 * Side;
        }
    }
}
