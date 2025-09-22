using System.ComponentModel.DataAnnotations;

namespace Linkfolio.Api.DTOs
{
    public class UserUpdate
    {
        public class UserDataForUpdate
        {
            public string? Name { get; set; }
            [EmailAddress]
            public string? Email { get; set; }

            [StringLength(20, MinimumLength = 6, ErrorMessage = "Password must be between 6 and 20 characters.")]
            public string? Password { get; set; }
        }

        public class LoginResponse
        {
            public string Token { get; set; } = string.Empty;
            public string UserId { get; set; } 
            public string Email { get; set; }
            public string Name { get; set; } = string.Empty;
            public string Role { get; set; }
        }
    }
}
