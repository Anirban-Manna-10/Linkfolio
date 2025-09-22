using Linkfolio.Api.Data;
using Linkfolio.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using MongoDB.Driver;
using MongoDB.Driver.Core.Connections;
using System.Security.Cryptography.X509Certificates;
using System.Text.RegularExpressions;
using static Linkfolio.Api.DTOs.UserUpdate;

namespace Linkfolio.Api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class UserController : ControllerBase
    {
        
        public readonly AppDbContext _context;

        public UserController(AppDbContext context)
        {
            this._context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SignUp(User account)
        {
            if(string.IsNullOrEmpty(account.Name)  || string.IsNullOrEmpty(account.Password) || string.IsNullOrWhiteSpace(account.Email))
                return BadRequest("Name, Email and Password are required.");

            if(!Regex.IsMatch(account.Email, @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
            {
                return BadRequest("Invalid email format.");
            }
            var filter = Builders<User>.Filter.Where(u => u.Email == account.Email);
            var existingEmail = await _context.userCollection.Find(filter).FirstOrDefaultAsync();
            if(existingEmail != null)
            {
                return BadRequest("Email already in use.");
            }

            account.Password = BCrypt.Net.BCrypt.HashPassword(account.Password);
            account.Audit.CreatedAt = DateTime.UtcNow;
            account.Audit.UpdatedAt = DateTime.UtcNow;
            account.LastLoginAt = DateTime.UtcNow;
            //account.Role = Roles.User;

            await _context.userCollection.InsertOneAsync(account);
            return Ok(account);
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromQuery] string email, [FromQuery] string password)
        {
            if(string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
                return BadRequest("Email and Password are required.");
            var filter = Builders<User>.Filter.Where(u => u.Email == email);
            var user = await _context.userCollection.Find(filter).FirstOrDefaultAsync();
            if(user == null)
            {
                return NotFound("Email is not registered yet!");
            }
            bool isPassword = BCrypt.Net.BCrypt.Verify(password, user.Password);
            if(!isPassword)
            {
                return Unauthorized("Invalid password.");
            }
            var update = Builders<User>.Update.Set(u => u.LastLoginAt, DateTime.UtcNow)
                                              .Set(u => u.Audit.UpdatedAt, DateTime.UtcNow);
            await _context.userCollection.UpdateOneAsync(filter, update);
            LoginResponse res = new()
            {
                Email = user.Email,
                UserId = user.Id!,
                Name = user.Name,
                Role = user.Role.ToString(),
                Token = GenerateJwtToken(user)
            };
            return Ok(res);
        }
        
        private string GenerateJwtToken(User user)
        {
            return "dummy-jwt_Token";
        }

        [HttpPost("edit")]
        public async Task<IActionResult> EditProfile([FromQuery] string userId,UserDataForUpdate account)
        {
            var filter = Builders<User>.Filter.Empty;

            if (string.IsNullOrEmpty(userId))
                return BadRequest("UserId is required.");
            else
            {
                filter &= Builders<User>.Filter.Where(u => u.Id == userId);
                var existingUser = await _context.userCollection.Find(filter).FirstOrDefaultAsync();
                if(existingUser == null)
                {
                    return NotFound("User not found.");
                }
            }
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var updates = new List<UpdateDefinition<User>>();
            var builder = Builders<User>.Update;
            if(!string.IsNullOrEmpty(account.Name) || !string.IsNullOrEmpty(account.Email) || !string.IsNullOrEmpty(account.Password))
            {
                updates.Add(builder.Set(u => u.Audit.UpdatedAt, DateTime.UtcNow));
            }
            else
            {
                return BadRequest("Nothing to update !");
            }

            if (!string.IsNullOrEmpty(account.Name))
            {
                updates.Add(builder.Set(u => u.Name, account.Name));
            }

            if (!string.IsNullOrEmpty(account.Email))
            {
                updates.Add(builder.Set(u => u.Email, account.Email));
            }
            if (!string.IsNullOrEmpty(account.Password))
            {
                account.Password = BCrypt.Net.BCrypt.HashPassword(account.Password);
                updates.Add(builder.Set(u => u.Password, account.Password));
            }

            if (updates.Count == 0)
                return BadRequest("No valid fields provided to update.");

            var updateDefinition = Builders<User>.Update.Combine(updates);
            var result = await _context.userCollection.UpdateOneAsync(filter, updateDefinition);

            if (result.ModifiedCount == 0)
                return StatusCode(304, "No changes were made.");

            return Ok("User updated successfully.");
        }


    }
}