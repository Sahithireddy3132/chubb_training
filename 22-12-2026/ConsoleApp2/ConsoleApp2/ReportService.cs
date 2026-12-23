/*class ReportService
{
    public void GenerateReport(string reportType)
    {
        if(reportType== "PDF")
        {
            Console.WriteLine("Generating PDF report");
        }
        else if (reportType == "Excel")
        {
            Console.WriteLine("Generating Excel report");
        }
        // for adding new functionality, we need to modify this class -- breaks OCP
        else if (reportType== "CSV")
        {
            Console.WriteLine("Generating CSV report");
        }
    }
}*/

class ReportService
{
    public void GenerateReport(IReport report)
    {
        report.Generate();
    }
}