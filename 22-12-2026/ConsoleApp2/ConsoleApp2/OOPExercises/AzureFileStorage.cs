
using System;

namespace ConsoleApp2.OOPExercises
{
    class AzureFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved in Azure Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from Azure Storage");
        }
    }
}
