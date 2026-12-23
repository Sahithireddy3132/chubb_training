
using System;

namespace ConsoleApp2.OOPExercises
{
    class AwsFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved in AWS Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from AWS Storage");
        }
    }
}
