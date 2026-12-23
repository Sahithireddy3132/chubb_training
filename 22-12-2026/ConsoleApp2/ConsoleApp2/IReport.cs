interface IReport
{
    void Generate();
}

class PDFReport : IReport
{
    public void Generate()

    {
        Console.WriteLine("Generating PDF report");
    }
}

class ExelReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating Excel report");
    }
}

class CSVReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating CSV report");
    }
}