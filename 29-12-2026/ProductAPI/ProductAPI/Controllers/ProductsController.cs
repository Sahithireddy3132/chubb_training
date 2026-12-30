using Microsoft.AspNetCore.Mvc;
using ProductAPI.Models;

namespace ProductAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private static List<Product> products = new List<Product>()
        {
            new Product
            {
                Id = 1,
                Title = "Essence Mascara Lash Princess",
                Description = "Mascara with volumizing and lengthening effects.",
                Category = "beauty",
                Price = 9.99m,
                Stock = 99,
                Thumbnail = "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
            },

            new Product
            {
                Id = 2,
                Title = "Eyeshadow Palette with Mirror",
                Description = "Versatile eyeshadow shades with a built-in mirror.",
                Category = "beauty",
                Price = 19.99m,
                Stock = 34,
                Thumbnail = "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
            },

            new Product
            {
                Id = 3,
                Title = "Powder Canister",
                Description = "Lightweight setting powder for a smooth finish.",
                Category = "beauty",
                Price = 14.99m,
                Stock = 89,
                Thumbnail = "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp"
            },

            new Product
            {
                Id = 4,
                Title = "Red Lipstick",
                Description = "Creamy red lipstick with a vibrant finish.",
                Category = "beauty",
                Price = 12.99m,
                Stock = 91,
                Thumbnail = "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp"
            },

            new Product
            {
                Id = 5,
                Title = "Red Nail Polish",
                Description = "Quick-drying nail polish with a glossy finish.",
                Category = "beauty",
                Price = 8.99m,
                Stock = 79,
                Thumbnail = "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp"
            },

            new Product
            {
                Id = 6,
                Title = "Calvin Klein CK One",
                Description = "Classic unisex fragrance with a fresh scent.",
                Category = "fragrances",
                Price = 49.99m,
                Stock = 29,
                Thumbnail = "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp"
            },

            new Product
            {
                Id = 7,
                Title = "Chanel Coco Noir Eau De",
                Description = "Elegant fragrance with grapefruit and rose notes.",
                Category = "fragrances",
                Price = 129.99m,
                Stock = 58,
                Thumbnail = "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp"
            },

            new Product
            {
                Id = 8,
                Title = "Dior J'adore",
                Description = "Luxurious floral fragrance with rose and jasmine.",
                Category = "fragrances",
                Price = 89.99m,
                Stock = 98,
                Thumbnail = "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp"
            },

            new Product
            {
                Id = 11,
                Title = "Annibale Colombo Bed",
                Description = "Elegant and comfortable wooden bed.",
                Category = "furniture",
                Price = 1899.99m,
                Stock = 47,
                Thumbnail = "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp"
            }
        };

        [HttpGet]
        public IActionResult GetAllProducts()
        {
            return Ok(products);
        }

        [HttpGet("{id}")]
        public IActionResult GetProductById(int id)
        {
            var product = products.FirstOrDefault(p => p.Id == id);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            return Ok(product);
        }

        [HttpPost]
        public IActionResult AddProduct(Product product)
        {
            product.Id = products.Count > 0
                ? products.Max(p => p.Id) + 1
                : 1;

            products.Add(product);

            return CreatedAtAction(
                nameof(GetProductById),
                new { id = product.Id },
                product
            );
        }

        [HttpPut("{id}")]
        public IActionResult UpdateProduct(int id, Product product)
        {
            var existingProduct = products.FirstOrDefault(p => p.Id == id);

            if (existingProduct == null)
            {
                return NotFound("Product not found");
            }

            existingProduct.Title = product.Title;
            existingProduct.Description = product.Description;
            existingProduct.Category = product.Category;
            existingProduct.Price = product.Price;
            existingProduct.Stock = product.Stock;
            existingProduct.Thumbnail = product.Thumbnail;

            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteProduct(int id)
        {
            var product = products.FirstOrDefault(p => p.Id == id);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            products.Remove(product);

            return NoContent();
        }
    }
}