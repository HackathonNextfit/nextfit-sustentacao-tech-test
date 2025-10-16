
using Dapper; using NextFit.Domain.Interfaces; using NextFit.Infrastructure.Data;
namespace NextFit.Infrastructure.Repositories;
public class PedidoRepository : IPedidoRepository
{
    private readonly AppDbContext _db;
    public PedidoRepository(AppDbContext db)=>_db=db;
    public async Task<decimal> GetTotalHistoricoComprasAsync(int clienteId)
    {
        using var conn=_db.Connection();
        var sql = @"
            SELECT COALESCE(SUM(total),0) 
            FROM pedido 
            WHERE idcliente = @clienteId
              AND datacriacao >= NOW() - INTERVAL '365 days'";
        return await conn.ExecuteScalarAsync<decimal>(sql, new { clienteId });
    }
}
