
using System;

namespace ConsoleApp2.OOPExercises
{
    class FileManager
    {
        // Upload Single File
        public void Upload(IFileStorage storage, string fileName)
        {
            storage.Save(fileName);
        }

        // Upload Multiple Files
        public void Upload(IFileStorage storage, string[] fileNames)
        {
            foreach (string fileName in fileNames)
            {
                storage.Save(fileName);
            }
        }
    }
}
