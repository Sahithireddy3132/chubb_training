
using System;

namespace ConsoleApp2.OOPExercises
{
    class LocalFileStorage : IFileStorage
    {
        public void Save(string fileName)
        {
            Console.WriteLine($"{fileName} saved in Local Storage");
        }

        public void Delete(string fileName)
        {
            Console.WriteLine($"{fileName} deleted from Local Storage");
        }
    }
}
