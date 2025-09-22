//using MongoDB.Bson;
//using MongoDB.Bson.Serialization.Attributes;

//namespace Linkfolio.Api.Models
//{
//    public class Profile
//    {
//        public class Profile
//        {
//            [BsonId]
//            [BsonRepresentation(BsonType.ObjectId)]
//            public string Id { get; set; } = ObjectId.GenerateNewId().ToString();

//            // owner
//            [BsonElement("ownerId")]
//            [BsonRepresentation(BsonType.ObjectId)]
//            public string OwnerId { get; set; } = string.Empty;

//            // public handle (unique) e.g. "john"
//            [BsonElement("handle")]
//            public string Handle { get; set; } = string.Empty;

//            [BsonElement("displayName")]
//            public string? DisplayName { get; set; }

//            [BsonElement("bio")]
//            public string? Bio { get; set; }

//            [BsonElement("avatar")]
//            public FileRef? Avatar { get; set; }

//            [BsonElement("banner")]
//            public FileRef? Banner { get; set; }

//            [BsonElement("theme")]
//            public ProfileTheme Theme { get; set; } = new();

//            // social links map: "twitter" => "https://..."
//            [BsonElement("socials")]
//            public Dictionary<string, string> Socials { get; set; } = new();

//            // flexible content blocks/sections (resume, menu, gallery etc.)
//            [BsonElement("sections")]
//            public List<Section> Sections { get; set; } = new();

//            // cached aggregates for quick reads
//            [BsonElement("counters")]
//            public ProfileCounters Counters { get; set; } = new();

//            [BsonElement("visibility")]
//            public Visibility Visibility { get; set; } = Visibility.Public;

//            [BsonElement("metadata")]
//            public Dictionary<string, string> Metadata { get; set; } = new();

//            [BsonElement("audit")]
//            public Audit Audit { get; set; } = new();
//        }

//    }
//}
