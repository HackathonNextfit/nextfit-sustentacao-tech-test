
using Npgsql; using System.Data;
namespace NextFit.Infrastructure.Data;
public class AppDbContext { private readonly string _conn; public AppDbContext(string conn)=>_conn=conn; public IDbConnection Connection()=> new NpgsqlConnection(_conn); }
