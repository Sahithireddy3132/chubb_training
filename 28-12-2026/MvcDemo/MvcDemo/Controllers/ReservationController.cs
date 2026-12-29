using Microsoft.AspNetCore.Mvc;

namespace MVCdemo.Controllers
{
    public class ReservationController : Controller
    {
        public IActionResult Book()
        {
            TempData["Message"] = "Booking confirmed successfully!";

            ViewData["HotelName"] = "Taj Hotel";

            ViewBag.RoomType = "Deluxe Room";

            return RedirectToAction("Confirmation");
        }

        public IActionResult Confirmation()
        {
            return View();
        }
    }
}