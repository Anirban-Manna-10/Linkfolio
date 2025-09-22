using Linkfolio.Api.Models;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.Text.Json;

namespace Linkfolio.Api.Models
{
    public class User
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        // Provider (google)
        //[BsonElement("authProvider")]
        //public AuthProvider AuthProvider { get; set; } = AuthProvider.Google;

        // Unique id from provider (Google sub)
        //[BsonElement("providerId")]
        //public string ProviderId { get; set; } = string.Empty;

        [BsonElement("email")]
        public required string Email { get; set; } = string.Empty;

        [BsonElement("name")]
        public required string Name { get; set; }

        //[BsonElement("pictureUrl")]
        //public string? PictureUrl { get; set; }

        [BsonElement("emailVerified")]
        public bool EmailVerified { get; set; } = false;

        [BsonElement("role")]
        public Roles Role { get; set; } = Roles.Viewer;

        [BsonElement("password")]
        public required string Password { get; set; }

        [BsonElement("settings")]
        public UserSettings Settings { get; set; } = new();

        [BsonElement("lastLoginAt")]
        public DateTime? LastLoginAt { get; set; }

        [BsonElement("deleted")]
        public bool Deleted { get; set; } = false;

        [BsonElement("audit")]
        public Audit Audit { get; set; } = new();

    }

    public class UserSettings
    {
        [BsonElement("defaultTheme")]
        public string DefaultTheme { get; set; } = "light";

        [BsonElement("notifications")]
        public NotificationSettings Notifications { get; set; } = new();
    }

    public class NotificationSettings
    {
        [BsonElement("emails")]
        public bool Emails { get; set; } = false;

        [BsonElement("inApp")]
        public bool InApp { get; set; } = false;
    }

    public enum Roles
    {
        Admin  = 0,
        Viewer = 1,
        User = 2,
    }

    public class Audit
    {
        [BsonElement("createdAt")]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        //[BsonElement("createdBy")]
        //[BsonRepresentation(BsonType.ObjectId)]
        //public string? CreatedBy { get; set; }
    
        [BsonElement("updatedAt")]
        public DateTime? UpdatedAt { get; set; }

    }
}


    //public enum AuthProvider
    //{
    //    Google,
        
    //}

    // ========== Profile (public) ==========
    //public class Profile
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    // owner
    //    [BsonElement("ownerId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string OwnerId { get; set; } = string.Empty;

    //    // public handle (unique) e.g. "john"
    //    [BsonElement("handle")]
    //    public string Handle { get; set; } = string.Empty;

    //    [BsonElement("displayName")]
    //    public string? DisplayName { get; set; }

    //    [BsonElement("bio")]
    //    public string? Bio { get; set; }

    //    [BsonElement("avatar")]
    //    public FileRef? Avatar { get; set; }

    //    [BsonElement("banner")]
    //    public FileRef? Banner { get; set; }

    //    [BsonElement("theme")]
    //    public ProfileTheme Theme { get; set; } = new();

    //    // social links map: "twitter" => "https://..."
    //    [BsonElement("socials")]
    //    public Dictionary<string, string> Socials { get; set; } = new();

    //    // flexible content blocks/sections (resume, menu, gallery etc.)
    //    [BsonElement("sections")]
    //    public List<Section> Sections { get; set; } = new();

    //    // cached aggregates for quick reads
    //    [BsonElement("counters")]
    //    public ProfileCounters Counters { get; set; } = new();

    //    [BsonElement("visibility")]
    //    public Visibility Visibility { get; set; } = Visibility.Public;

    //    [BsonElement("metadata")]
    //    public Dictionary<string, string> Metadata { get; set; } = new();

    //    [BsonElement("audit")]
    //    public Audit Audit { get; set; } = new();
    //}

    //public enum Visibility
    //{
    //    Public,
    //    Private,
    //    Unlisted
    //}

    //public class ProfileTheme
    //{
    //    [BsonElement("accentColor")]
    //    public string? AccentColor { get; set; } = "#0ea5e9"; // default

    //    [BsonElement("darkMode")]
    //    public bool DarkMode { get; set; } = false;

    //    [BsonElement("font")]
    //    public string? Font { get; set; }
    //}

    //public class ProfileCounters
    //{
    //    [BsonElement("totalViews")]
    //    public long TotalViews { get; set; } = 0;

    //    [BsonElement("uniqueVisitors")]
    //    public long UniqueVisitors { get; set; } = 0;

    //    [BsonElement("totalLinks")]
    //    public int TotalLinks { get; set; } = 0;

    //    [BsonElement("totalReviews")]
    //    public int TotalReviews { get; set; } = 0;
    //}

    //// ========== Section (flexible content block) ==========
    //public class Section
    //{
    //    [BsonElement("id")]
    //    public string Id { get; set; } = Guid.NewGuid().ToString();

    //    [BsonElement("type")]
    //    public SectionType Type { get; set; }

    //    [BsonElement("title")]
    //    public string? Title { get; set; }

    //    // JSON payload for the section content (flexible). Store typed DTOs when reading/writing.
    //    [BsonElement("content")]
    //    public BsonDocument? Content { get; set; }

    //    [BsonElement("order")]
    //    public int Order { get; set; } = 0;

    //    [BsonElement("visible")]
    //    public bool Visible { get; set; } = true;
    //}

    //public enum SectionType
    //{
    //    Links,      // quick links / linktree style
    //    Resume,     // PDF or structured entries
    //    Gallery,    // photos, videos
    //    Services,   // service listings
    //    Menu,       // restaurant menu
    //    Reviews,    // reviews block
    //    Custom      // custom HTML or markdown
    //}

    //// ========== Link (short URL) ==========
    //public class ShortLink
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    [BsonElement("ownerId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string OwnerId { get; set; } = string.Empty;

    //    // optional namespace (profile handle) for user-scoped links, otherwise global
    //    [BsonElement("namespace")]
    //    public string? Namespace { get; set; }

    //    // slug: "abcd", "promo-2025"
    //    [BsonElement("slug")]
    //    public string Slug { get; set; } = string.Empty;

    //    [BsonElement("targetUrl")]
    //    public string TargetUrl { get; set; } = string.Empty;

    //    [BsonElement("title")]
    //    public string? Title { get; set; }

    //    [BsonElement("description")]
    //    public string? Description { get; set; }

    //    [BsonElement("tags")]
    //    public List<string> Tags { get; set; } = new();

    //    [BsonElement("expiresAt")]
    //    public DateTime? ExpiresAt { get; set; }

    //    [BsonElement("isActive")]
    //    public bool IsActive { get; set; } = true;

    //    // click counters cache
    //    [BsonElement("counters")]
    //    public LinkCounters Counters { get; set; } = new();

    //    // redirect options (open in new tab, nofollow, track utm)
    //    [BsonElement("options")]
    //    public RedirectOptions Options { get; set; } = new();

    //    [BsonElement("audit")]
    //    public Audit Audit { get; set; } = new();
    //}

    //public class RedirectOptions
    //{
    //    [BsonElement("openInNewTab")]
    //    public bool OpenInNewTab { get; set; } = true;

    //    [BsonElement("nofollow")]
    //    public bool Nofollow { get; set; } = true;
    //}

    //public class LinkCounters
    //{
    //    [BsonElement("clicks")]
    //    public long Clicks { get; set; } = 0;

    //    [BsonElement("uniqueClicks")]
    //    public long UniqueClicks { get; set; } = 0;
    //}

    //// ========== Visit / Analytics ==========
    //// We store a visit document for each view/click (append-only), with hashed token only.
    //public class Visit
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    // either profile or link
    //    [BsonElement("profileId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string? ProfileId { get; set; }

    //    [BsonElement("linkId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string? LinkId { get; set; }

    //    // hashed visitor token (not raw IP)
    //    [BsonElement("visitorTokenHash")]
    //    public string VisitorTokenHash { get; set; } = string.Empty;

    //    [BsonElement("userAgent")]
    //    public string? UserAgent { get; set; }

    //    [BsonElement("referrer")]
    //    public string? Referrer { get; set; }

    //    [BsonElement("countryCode")]
    //    public string? CountryCode { get; set; } // ISO-2 or ISO-3

    //    [BsonElement("deviceType")]
    //    public string? DeviceType { get; set; } // mobile / desktop / tablet

    //    [BsonElement("createdAt")]
    //    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    //}

    //// ========== Review ==========
    //public class Review
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    [BsonElement("profileId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string ProfileId { get; set; } = string.Empty;

    //    // optional author fields (can be anonymous)
    //    [BsonElement("authorName")]
    //    public string? AuthorName { get; set; }

    //    [BsonElement("authorEmailHash")]
    //    public string? AuthorEmailHash { get; set; } // hashed for spam control, not raw email

    //    [BsonElement("rating")]
    //    public int Rating { get; set; } = 5; // 1..5

    //    [BsonElement("text")]
    //    public string? Text { get; set; }

    //    [BsonElement("approved")]
    //    public bool Approved { get; set; } = false;

    //    [BsonElement("spamScore")]
    //    public double SpamScore { get; set; } = 0.0;

    //    [BsonElement("audit")]
    //    public Audit Audit { get; set; } = new();
    //}

    //// ========== File reference (cloud storage) ==========
    //public class FileRef
    //{
    //    // e.g. Cloudinary public id or S3 key
    //    [BsonElement("storageId")]
    //    public string StorageId { get; set; } = string.Empty;

    //    [BsonElement("url")]
    //    public string Url { get; set; } = string.Empty;

    //    [BsonElement("mimeType")]
    //    public string? MimeType { get; set; }

    //    [BsonElement("size")]
    //    public long? Size { get; set; }

    //    [BsonElement("thumbnailUrl")]
    //    public string? ThumbnailUrl { get; set; }

    //    [BsonElement("metadata")]
    //    public Dictionary<string, string> Metadata { get; set; } = new();
    //}

    //// ========== Uploaded file record (optional collection) ==========
    //public class StoredFile
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    [BsonElement("ownerId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string? OwnerId { get; set; }

    //    [BsonElement("ref")]
    //    public FileRef Ref { get; set; } = new FileRef();

    //    [BsonElement("purpose")]
    //    public string? Purpose { get; set; } // avatar, resume, gallery

    //    [BsonElement("audit")]
    //    public Audit Audit { get; set; } = new();
    //}

    //// ========== API Key / Short lived tokens (if needed) ==========
    //public class ApiKey
    //{
    //    [BsonId]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

    //    [BsonElement("ownerId")]
    //    [BsonRepresentation(BsonType.ObjectId)]
    //    public string? OwnerId { get; set; }

    //    [BsonElement("keyHash")]
    //    public string KeyHash { get; set; } = string.Empty;

    //    [BsonElement("scopes")]
    //    public List<string> Scopes { get; set; } = new();

    //    [BsonElement("disabled")]
    //    public bool Disabled { get; set; } = false;

    //    [BsonElement("expiresAt")]
    //    public DateTime? ExpiresAt { get; set; }

    //    [BsonElement("audit")]
    //    public Audit Audit { get; set; } = new();
    //}

